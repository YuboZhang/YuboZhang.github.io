---
title: Configure a Git proxy for HTTP, HTTPS, and SSH
date: 2024-11-14 13:37:06
updated: 2026-12-27 13:18:00
categories:
  - [Tool]
tags:
  - Linux
  - github
  - proxy
mathjax: false
---

The examples below assume a SOCKS5 proxy listening on `127.0.0.1:1080`. Replace the port if your setup differs.

## HTTP and HTTPS

Configure Git to use the proxy:

```bash
git config --global http.proxy socks5://127.0.0.1:1080
git config --global https.proxy socks5://127.0.0.1:1080
```

Alternatively, add the settings to `~/.gitconfig`:

```ini
[http]
    proxy = socks5://127.0.0.1:1080
[https]
    proxy = socks5://127.0.0.1:1080
```

To remove the proxy later:

```bash
git config --global --unset http.proxy
git config --global --unset https.proxy
```

## SSH

Git over SSH does not read `http.proxy`. Use `proxychains` to route it through the same SOCKS5 proxy.

### Install proxychains

On Arch Linux or Manjaro:

```bash
sudo pacman -S proxychains-ng
```

### Configure proxychains

Add the proxy to the `ProxyList` section of `/etc/proxychains.conf`:

```ini
[ProxyList]
socks5 127.0.0.1 1080
```

### Wrap Git commands

Add an alias to `~/.zshrc`:

```bash
alias git="proxychains -q git"
```

Open a new terminal, then use Git over SSH as usual. This works once your SSH public key is registered on GitHub.
