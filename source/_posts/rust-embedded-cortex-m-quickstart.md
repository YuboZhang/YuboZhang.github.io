---
title: "Rust on Cortex-M: quickstart notes"
date: 2020-09-03 19:35:45
updated: 2026-12-27 13:18:00
categories:
  - [Rust]
tags:
  - Cortex-M
  - Rust
  - Embedded
mathjax: false
---

Notes for running Rust programs on Cortex-M microcontrollers. The [Embedded Rust Book](https://docs.rust-embedded.org/book/intro/index.html) covers the workflow, and the [Discovery book setup chapter](https://docs.rust-embedded.org/discovery-mb2/03-setup/) covers toolchain installation.

Start from the [cortex-m-quickstart](https://github.com/rust-embedded/cortex-m-quickstart) template, then install the binary utilities and LLVM tools:

```bash
cargo install cargo-binutils
rustup component add llvm-tools-preview
```

`llvm-tools-preview` provides tools such as `readobj`. Without it, commands fail with `Failed to execute tool: readobj`.
