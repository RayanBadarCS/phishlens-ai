# PhishLens

**Explainable phishing triage for security teams.** PhishLens is a privacy-first, browser-based expert system: it extracts common phishing indicators, applies a weighted rule model, and shows the evidence behind each recommendation. The project demonstrates interpretable, rule-based AI concepts without claiming to be a trained machine-learning detector.

## What it does

- Analyzes message text, sender address, and a supplied URL in the browser.
- Scores observable signals such as urgency, credential requests, deceptive domains, insecure links, and money movement.
- Shows the evidence and points behind every score, plus a recommended next step.
- Exports an evidence-only JSON report without including the pasted message body.
- Includes safe sample messages and a recent-analysis list for the current session.
- Keeps untrusted message text escaped in the results UI to prevent injected HTML from becoming executable markup.
- Validates the static site in GitHub Actions and deploys it to GitHub Pages.

## Run locally

Open `index.html` in a modern browser, or serve this folder with any static file server, for example `python -m http.server 8000`, then visit `http://localhost:8000`.

## Deploy

Open a pull request into `main`; merge it to trigger `.github/workflows/deploy.yml`. The workflow checks JavaScript syntax and local asset references before deploying the repository root to GitHub Pages. Set **Settings → Pages → Build and deployment → Source** to **GitHub Actions** if Pages has not been enabled for the repository.

## How the score works

PhishLens applies weighted, visible rules to the supplied text. Signals add points, the total is capped at 100, and the interface maps scores to three review bands: low signal (0–27), review carefully (28–54), and high risk (55–100). The interface displays every matched signal so an analyst can challenge the result. This is a rule-based expert system demonstrating interpretable AI concepts, not a trained machine-learning model or a verdict. A low score does not establish legitimacy, and a high score should be reviewed in context.

## Privacy and limitations

Analysis runs locally in the browser; message content is not uploaded by this app. Exported reports contain the sender label, risk score, rule evidence, and response guidance, but not the message body or full URL. PhishLens does not open or fetch URLs, query threat-intelligence services, inspect full mail headers, or use a remote LLM. URL and brand checks are heuristic and can produce false positives or miss new techniques. Do not paste secrets into untrusted environments. Verify sensitive requests through a known trusted channel.

## Core concepts demonstrated

Threat modeling · text feature extraction · rule-based expert systems · explainability · risk calibration · analyst-in-the-loop response · safe output encoding · privacy by design · CI validation · continuous deployment.

## License

MIT. See [LICENSE](LICENSE).

