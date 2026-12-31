# BLUE Creator ID demonstrator

Browser demonstrator for the BLUE-CREATOR-ID 1.0 protocol. It signs and verifies content locally, without accounts or a server.

Live: https://blueforhumanity.org/creator-id/

| File | Purpose |
|---|---|
| `verifier.js` | Independent verifier, including the retired legacy-1.0 format |
| `signer.js` | Key handling and signing |
| `app.js`, `index.html`, `style.css` | User interface |
| `i18n.js`, `demo-i18n.js` | Interface texts (PL, EN, DE) |
| `demo-data.js`, `examples/` | Fictional examples |
| `partners-content.js` | Partner information and roadmap |

There are no third-party runtime dependencies. Tests are in `../creator-id-tests/`.

This is a prototype. It has not had an independent security audit.

## License

No open-source license has been granted for these files yet. See the Licensing section of the repository README.
