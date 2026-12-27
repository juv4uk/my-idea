# Third-party notices

This file records the provenance and license notices for the minified JavaScript files committed under `public/vendor/`. It is a focused inventory of those static vendor assets, **not** a complete inventory of all npm, Rust, Tauri, build-time, or transitive dependencies.

## DOMPurify

- **File:** `public/vendor/dompurify.min.js`
- **Version:** 3.4.13 (the file banner identifies this version).
- **Copyright notice in the file:** Cure53 and other contributors.
- **License notice in the file:** Apache License 2.0 and Mozilla Public License 2.0.
- **Upstream project and license text:** https://github.com/cure53/DOMPurify/blob/3.4.13/LICENSE

Keep the copyright, license, and related notices supplied with the upstream release.

## Marked

- **File:** `public/vendor/marked.min.js`
- **Version in the file banner:** 4.3.0.
- **Copyright notice in the file:** Christopher Jeffrey, 2011–2023.
- **License:** MIT, as stated in the file banner.
- **Upstream project and license:** https://github.com/markedjs/marked and https://github.com/markedjs/marked/blob/master/LICENSE

**Version mismatch to resolve:** the committed file identifies itself as Marked 4.3.0, while `package.json` and `bun.lock` declare/lock Marked 18.0.9. This notice records the file that is actually present; it does not relabel the bundled 4.3.0 artifact as 18.0.9. Before the next release, either replace the vendor file with the intended locked version or document why this older copy is intentionally retained.

## Mermaid

- **File:** `public/vendor/mermaid.min.js`
- **Version:** the minified file has no reliable version banner. `package.json` and `bun.lock` declare/lock Mermaid 11.16.1, but that metadata alone does not prove that this exact committed bundle was built from that release.
- **Upstream project:** https://github.com/mermaid-js/mermaid
- **Upstream license:** MIT; the upstream repository's license notice identifies Knut Sveidqvist, 2014–2026.
- **License text:** https://github.com/mermaid-js/mermaid/blob/develop/LICENSE

The precise version of the committed minified bundle remains unverified. Preserve the upstream MIT notice and verify the bundle's source version before claiming that the vendor file matches the lockfile.

## Scope

The repository's root [LICENSE](LICENSE) applies only to the author's own work. It does not replace or relicense these third-party components. Keep this notice with redistributed copies of the corresponding files and consult each upstream license for its complete terms.
