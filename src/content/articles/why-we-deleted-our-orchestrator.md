---
title: Why we deleted our orchestrator
description: Our first bet was containerless orchestration with Nix flakes and systemd. A retrospective on what it taught us, and why we started over with a language.
date: 2026-05-07
program: retrospective
---

Our first thesis fit in one sentence. Containers simplify packaging, but they inherit the host kernel, depend on dynamic linking and fragment reproducibility. So drop them: run workloads as systemd units on NixOS, and let a Nix flake be the single source of truth for both development and production.

We built that. The [proof of concept](https://github.com/l1ne-company/l1ne-poc), written in Zig, spoke systemd's notify and watchdog protocol directly over its socket and tracked CPU and memory limits per instance. A small Rust HTTP server, capped at 50 MB and 10% of a CPU, served as the test workload. Built artifacts were immutable and stored by hash, so workloads could scale *by reference rather than reconstruction*.

## What went well

- **Nix delivered on reproducibility.** A flake really did produce the same closure on a laptop and on a server.
- **systemd is a capable supervisor.** Restarts, cgroups, resource limits and journald were there for free.
- **Deterministic simulation was worth it.** The second version, written in the style of TigerBeetle, had a seeded fault injector, a fixed-size write-ahead log with deterministic replay, and static allocation. We found bugs we would not have found otherwise.

## What did not

We were still shipping a box. A smaller, more honest box, but the unit of deployment was still a service: a process with a configuration, scheduled onto a machine. Every hard problem of orchestration was still there. We had only changed which tool solved it.

The real waste was not the container. It was that the system knew nothing about the code it ran. It could not tell that two services ran the same function, could not move a computation without moving its process, and could not safely run a task twice.

## Starting over

So we deleted it. The repository history has two commits named *nuke*, in May and June 2026. What replaced it is the design for [the inverse hypervisor](/articles/the-inverse-hypervisor/): a language whose code is content-addressed and effect-typed, so the runtime can move, deduplicate and re-run computation because it understands it.

Some pieces survived. Reproducible builds became [one-for-all](/articles/never-build-twice/). The habits of deterministic testing and explicit limits carry over. So does the conviction that cloud infrastructure should be as predictable as the code on it.

Deleting working code is uncomfortable. But a research lab exists to find out which bets are wrong, and to say so.
