---
title: QUIC from the RFCs up
description: quic-zig starts at the bytes. Here is RFC 9000's variable-length integer, the smallest piece of the wire format, and the order we read the twelve RFCs in.
date: 2026-03-24
program: quic-zig
---

A distributed runtime spends its life on the network, so we want to understand the transport underneath it. quic-zig is a QUIC implementation in Zig that we are writing from the specifications, with no dependencies and every allocation passed in explicitly.

It is early. Part of the wire format works: variable-length integers, long and short packet headers, and header parsing. The frame types of RFC 9000 section 12.4 are declared, but only PING and PADDING are serialized so far. Version negotiation and Retry packets, TLS, connections and streams are still stubs.

## The smallest piece: a varint

QUIC encodes most integers in 1, 2, 4 or 8 bytes. The top two bits of the first byte give the length, and the remaining bits hold the value in network byte order (RFC 9000, section 16).

| Prefix | Bytes | Usable bits | Largest value |
|---|---|---|---|
| `00` | 1 | 6 | 63 |
| `01` | 2 | 14 | 16,383 |
| `10` | 4 | 30 | 1,073,741,823 |
| `11` | 8 | 62 | 4,611,686,018,427,387,903 |

Decoding reads the prefix, checks that enough bytes are present, masks off the prefix and joins the rest:

```zig
pub fn decode(buf: []const u8) !struct { value: u64, len: usize } {
    if (buf.len < 1) return error.BufferTooSmall;
    const first_byte = buf[0];
    switch ((first_byte >> 6) & 0x3) {
        0b00 => return .{ .value = first_byte & 0x3f, .len = 1 },
        0b01 => {
            if (buf.len < 2) return error.BufferTooSmall;
            return .{ .value = (@as(u64, first_byte & 0x3f) << 8) | buf[1], .len = 2 };
        },
        // 4- and 8-byte cases follow the same pattern
        else => unreachable,
    }
}
```

The caller owns the buffer, and a short buffer is an error value instead of a crash. The whole library follows that rule.

## A reading order

QUIC is not one document. This is the order we read the RFCs in, and the order we plan to implement them:

- **Core:** RFC 8999 (invariants), 9000 (transport), 9001 (TLS), 9002 (loss recovery and congestion control).
- **HTTP/3:** RFC 9114, then 9204 (QPACK).
- **Extensions:** RFC 9221 (datagrams), 9287 (greasing the QUIC bit), 9368 (compatible version negotiation), 9369 (QUIC v2).
- **Implementation advice:** RFC 9308 and 9312.

LiteSpeed's [lsquic](https://github.com/litespeedtech/lsquic) is our reference for structure. The repository also includes a packet sniffer that prints a hex dump and the parsed header for every datagram it receives.

## Tested against everyone else

The goal is to be checked against the community [QUIC Interop Runner](https://interop.seemann.io) from the start, inside its network-simulator container. The harness is set up in the repository, and the handshake test is the first milestone.

Source: [github.com/l1ne-company/quic-zig](https://github.com/l1ne-company/quic-zig).
