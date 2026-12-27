---
title: "sbt on Windows: fixing garbled Chinese output"
date: 2022-05-02 21:33:26
updated: 2026-12-27 13:18:00
categories:
  - [Scala]
  - [Chisel]
  - [sbt]
tags:
  - sbt
  - encoding
mathjax: false
---

When running sbt in Windows PowerShell, Chinese date and time characters in the logs came out as mojibake.

## Temporary workaround

Set the JVM and console encodings to UTF-8 in the current PowerShell session before starting sbt:

```powershell
$env:JAVA_TOOL_OPTIONS = "-Dfile.encoding=UTF-8"
chcp 65001
sbt "testOnly gcd.GcdDecoupledTester"
```

## Permanent fix

Enable UTF-8 for non-Unicode programs in Windows:

1. Open **Control Panel → Region → Administrative**.
2. Click **Change system locale**.
3. Check **Beta: Use Unicode UTF-8 for worldwide language support**.
4. Confirm and restart Windows.

![Windows Region settings with the Beta UTF-8 option checked](/images/region.jpg)

## References

- [sbt issue #4322: How to set UTF-8 on Windows](https://github.com/sbt/sbt/issues/4322)
- [UTF-8 encoding (CHCP 65001) in PowerShell](https://www.delftstack.com/howto/powershell/powershell-utf-8-encoding-chcp-65001/)
