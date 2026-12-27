---
title: "Fixing the Bulletproofs build error: cannot find -lgmp"
date: 2020-09-02 23:31:23
updated: 2026-12-27 13:18:00
categories:
  - [Rust]
tags:
  - Zero Knowledge Proof
  - Rust
  - Bulletproofs
mathjax: false
---

Building [ZenGo-X/bulletproofs](https://github.com/ZenGo-X/bulletproofs) on Linux failed at the linking step:

```text
error: linking with `cc` failed: exit code: 1
  = note: /usr/bin/ld: cannot find -lgmp
```

The crate links against GMP, but the development package was missing. On Debian or Ubuntu, install it and rerun the tests:

```bash
sudo apt install libgmp-dev
cargo test --verbose
```

Once `libgmp-dev` was installed, the build succeeded and all 39 tests passed.
