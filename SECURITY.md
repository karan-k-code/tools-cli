# Security Policy

## Supported Versions

Only the latest release on the `main` branch (deployed at [tools-cli.konshu.in](https://tools-cli.konshu.in)) receives active security updates.

| Version | Supported |
| --- | --- |
| `1.x` (`main`) | Yes |
| `< 1.0` | No |

## Reporting a Vulnerability

If you discover a security vulnerability in **Tools CLI** (for example XSS, unsafe command rendering, dependency risk, or routing issues):

1. **Please do not open a public issue** for sensitive vulnerabilities.
2. Use GitHub's **Private Vulnerability Reporting** ("Security" → "Report a vulnerability") on the repository if enabled, or contact the maintainer through [github.com/karan-k-code](https://github.com/karan-k-code).
3. Include:
   - Affected route, file, or component
   - Steps to reproduce
   - Potential impact and suggested fix (if any)

We aim to acknowledge reports within 48 hours and ship fixes promptly via pull request.

## Educational Usage Notice

Tools CLI is a client-side educational companion and command simulator. Network and security utilities documented here (such as `nmap` and `theHarvester`) must only be used on systems and networks you own or have explicit written authorization to test.
