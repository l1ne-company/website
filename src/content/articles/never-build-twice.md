---
title: Never build twice
description: one-for-all splits every Rust build into a dependency layer and a source layer, then asks whether CI needs to build at all if the developer can prove they already did.
date: 2025-11-10
program: one-for-all
---

Continuous integration is mostly repetition. The same dependencies compile on every push, and CI rebuilds what the developer built minutes earlier on their own machine. one-for-all is our experiment in removing both kinds of repetition.

It is a Nix library for reproducible Rust builds. Its caching layer is built on [crane](https://github.com/ipetkov/crane) by Ivan Petkov, and we owe the core trick to that project.

## Two derivations per build

A cargo workspace is built twice, in two Nix derivations.

1. **Dependencies only.** The source is replaced by a dummy that keeps only `Cargo.toml` and `Cargo.lock`. Building it compiles every dependency and nothing of yours.
2. **Your code.** A second derivation uses the real source and imports the compiled artifacts from the first.

The first derivation changes only when the lockfile changes, so it is cached in the Nix store and can be shared through a binary cache. Clippy, tests, coverage, documentation, `cargo audit` and `cargo deny` all reuse the same artifacts. Each check is its own derivation, so changing clippy flags rebuilds only the clippy step.

## Verify instead of rebuild

The second question is harder. If a developer already built a commit, can CI check that claim instead of repeating the build?

one-for-all includes two small Rust tools, `build-signer` and `build-verifier`. After a local build, the signer produces a deterministic tarball of the artifact and signs a payload with Ed25519:

```json
{
  "commit": "…",
  "flake_lock_hash": "sha256 of flake.lock",
  "build_command": "nix build .#default",
  "artifact_tar_hash": "…",
  "timestamp": "…",
  "nonce": "…"
}
```

The proof is committed next to the code as `proofs/<commit>.json`. CI then checks three things: the signature, that the commit matches, and that the flake.lock hash matches. That costs a few hash checks and one signature verification.

## What a signature does not prove

A signature proves *who* vouched for a build, not that the build is correct. It is only as good as the list of trusted keys, and it assumes the build is deterministic enough that the artifact hash means something. Today the verifier accepts any key when no trusted-keys file exists, and the demo proof uses a placeholder artifact hash. This is an MVP, not a security boundary.

## Next: proofs about tests

The roadmap goes further. It aims to replace "a trusted person says this built" with a zero-knowledge proof that *these tests ran successfully on this source*. The roadmap also includes a content-addressed artifact store that serves builds by version, commit or proof ID. Neither exists yet. Choosing what statement to prove, and what proving it costs, is open research.

Source and templates: [github.com/l1ne-company/one-for-all](https://github.com/l1ne-company/one-for-all). Start with `nix flake init -t github:l1ne-company/one-for-all#quick-start`.
