---
title: "Android Biometric Authentication: Keymaster, StrongBox & Gatekeeper"
date: 2022-08-07 20:31:30
updated: 2026-12-27 13:18:00
categories:
  - [Android]
tags:
  - Biometric
  - Authentication
---

Android splits biometric authentication and key management across several components. This note summarizes how the pieces fit together, based on [The Android Platform Security Model](https://arxiv.org/pdf/1904.05572.pdf) and the [Android authentication documentation](https://source.android.com/docs/security/features/authentication).

## Authentication flow

Authentication establishes trust between the user and the keystore. The diagrams below show how Gatekeeper, fingerprint authentication, and Keymaster interact.

![Android authentication flow across Gatekeeper, fingerprint, keystore, and Keymaster](/images/authentication-flow.png)

![Data flow for fingerprint authentication](/images/DataFlowForFingerprintAuthentication.png)

## Keymaster

[Keymaster](https://source.android.com/docs/security/features/keystore) implements Android Keystore in the TEE to protect key storage and cryptographic operations, even after a kernel compromise. Apps can request hardware-bound keys, keys that require user authentication (through Gatekeeper or Weaver), and attestation certificates that prove these properties to a remote party ([`KeyGenParameterSpec`](https://developer.android.com/reference/android/security/keystore/KeyGenParameterSpec)).

![Client access to Keymaster through the kernel and TEE](/images/access-to-keymaster.png)

**Why authentication binding matters:** keeping a key in the TEE or a dedicated chip does not stop a compromised kernel from using it. An attacker who can reach the Keymaster interface can still use it as a signing oracle. Authentication-bound keys and user-presence checks make such operations require fresh user approval.

## StrongBox

StrongBox, specified starting with Android 9, implements keystore operations in separate tamper-resistant hardware (TRH). This adds an isolation layer around key material, helping defend against cold-boot attacks and hardware flaws such as Spectre/Meltdown, Rowhammer, and Clkscrew. The Pixel 3 was the first device with a dedicated StrongBox TRH (Titan M); other OEMs have since adopted similar secure elements.

## Gatekeeper and Weaver

[Gatekeeper](https://source.android.com/docs/security/features/authentication/gatekeeper) verifies PIN, password, and pattern lock factors inside the TEE and notifies Keymaster after successful authentication. **Weaver** provides the same function in tamper-resistant hardware and communicates with StrongBox.

## Further reading

- [Android biometrics in practice (Chinese)](https://segmentfault.com/a/1190000040140033)
- [Integrating Android biometric authentication into an app (Chinese)](https://segmentfault.com/a/1190000040175152)
- [Biometric crypto sample on GitHub](https://github.com/isaidamier/blogs.biometrics.cryptoBlog)
- [The Android Platform Security Model](https://arxiv.org/pdf/1904.05572.pdf)
