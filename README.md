# SafeAura

![Release](https://img.shields.io/github/v/release/Aayushisingh001/SafeAura?color=blue)
[![License](https://img.shields.io/badge/License-Proprietary-blue)](LICENSE)![Privacy](https://img.shields.io/badge/Privacy-First-success)
![Cost](https://img.shields.io/badge/Cost-Free-brightgreen)
![Platform](https://img.shields.io/badge/Platform-Web-blueviolet)
![Security](https://img.shields.io/badge/CodeQL-Enabled-green)
![Dependencies](https://img.shields.io/badge/Dependencies-Zero-orange)


[![Launch SafeAura](https://img.shields.io/badge/Launch-SafeAura-0078D4?style=for-the-badge&logo=github)](https://aayushisingh001.github.io/SafeAura/)




**Digital safety without paywalls.** Developed by Aayushi Singh.

A dependency-free, browser-first cybersecurity utility. Nine tools: scam/URL indicators, text redaction, password guidance, decoded UPI inspection, SHA-256, photo re-encoding, habit assessment, incident guidance and a sample awareness challenge. No accounts or paid APIs.

## Run locally
On Windows, double-click `START-WINDOWS.bat` (Python 3 must be installed). Alternatively, run `python -m http.server 8000` in this directory and open `http://localhost:8000`. For tests run `node --test engine.test.mjs` (Node 22). HTTPS or localhost is required for service workers and hashing.

## Publish
Create a public GitHub repository named SafeAura. Upload all project files to the main branch. In Settings > Pages choose Deploy from a branch, main, / (root). Review the deployment URL. No build dependencies.

## Limitations
Rule-based, English-first MVP; not AI or antivirus. QR image decoding, screenshot OCR, Hindi UI, breach checks and comprehensive games are not implemented. UPI inspection accepts decoded text only. Redaction is pattern-based and may miss data. Photo re-encoding removes original metadata but not visible sensitive details. PWA installation varies by browser. Offline support follows initial successful caching. No live reputation checks. Automated tests cover engine functions, not browser integration. Before public launch test on mobile and desktop, review policies and brand availability. Hosting terms and limits apply.

## Product strategy
Target everyday users facing suspicious messages and privacy risks. Prioritize fast, understandable checks and zero account friction. Static hosting minimizes marginal costs. No subscriptions, ads or revenue at launch. Organic growth through sharing useful tools. Validate with voluntary usability testing; track completion time and false positives on labelled examples without collecting private inputs. Future priorities: QR/OCR, bilingual UI, accessibility audit and broader scenario coverage.

## Security
No external runtime dependencies or automatic navigation to submitted links. Inputs rendered as text. Do not submit real secrets for testing. Report security issues privately to the maintainer through GitHub where available. Review browser compatibility and detection rules periodically.

## Design notes — release 1.1
The interface uses a restrained editorial layout, plain-language tool names, visible keyboard focus and responsive tool navigation. The Windows launcher binds the local server to loopback. Six engine tests pass; browser acceptance testing is still required. Test each tool with fictional data, switch tools during a file operation, and verify offline behaviour after initial loading.

## v1.0.1 update
Local file screening checks headers, risky extensions, double extensions and limited text patterns (first 1 MiB). It is not a malware verdict. OTP/PIN/CVV masking is pattern based. Payment identity remains unverified; no authorised verification API is connected. Habit score is self-reported. Emergency links are available. QR decoding, Hindi UI, photo metadata inspection and live reputation remain pending.
