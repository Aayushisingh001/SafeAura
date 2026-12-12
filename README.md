# SafeAura
**Digital safety without paywalls.** Developed by Aayushi Singh.

A dependency-free, browser-first cybersecurity utility. Nine tools: scam/URL indicators, text redaction, password guidance, decoded UPI inspection, SHA-256, photo re-encoding, habit assessment, incident guidance and a sample awareness challenge. No accounts or paid APIs.

## Run locally
On Windows, double-click `START-WINDOWS.bat` (Python 3 must be installed). Alternatively, run `python -m http.server 8000` in this directory and open `http://localhost:8000`. For tests run `node --test engine.test.mjs` (Node 22). HTTPS or localhost is required for service workers and hashing.

## Publish
Create a public GitHub repository named SafeAura. Upload all files including `.github/workflows/pages.yml` (GitHub Desktop recommended). In Settings > Pages choose GitHub Actions as source. Run the Pages workflow from Actions if needed. Review the deployment URL. No build dependencies.

## Limitations
Rule-based, English-first MVP; not AI or antivirus. QR image decoding, screenshot OCR, Hindi UI, breach checks and comprehensive games are not implemented. UPI inspection accepts decoded text only. Redaction is pattern-based and may miss data. Photo re-encoding removes original metadata but not visible sensitive details. PWA installation varies by browser. Offline support follows initial successful caching. No live reputation checks. Automated tests cover engine functions, not browser integration. Before public launch test on mobile and desktop, review policies and brand availability. Hosting terms and limits apply.

## Product strategy
Target everyday users facing suspicious messages and privacy risks. Prioritize fast, understandable checks and zero account friction. Static hosting minimizes marginal costs. No subscriptions, ads or revenue at launch. Organic growth through sharing useful tools. Validate with voluntary usability testing; track completion time and false positives on labelled examples without collecting private inputs. Future priorities: QR/OCR, bilingual UI, accessibility audit and broader scenario coverage.

## Security
No external runtime dependencies or automatic navigation to submitted links. Inputs rendered as text. Do not submit real secrets for testing. Report security issues privately to the maintainer through GitHub where available. Review browser compatibility and detection rules periodically.

## Design notes — release 1.1
The interface uses a restrained editorial layout, plain-language tool names, visible keyboard focus and responsive tool navigation. The Windows launcher binds the local server to loopback. Six engine tests pass; browser acceptance testing is still required. Test each tool with fictional data, switch tools during a file operation, and verify offline behaviour after initial loading.
