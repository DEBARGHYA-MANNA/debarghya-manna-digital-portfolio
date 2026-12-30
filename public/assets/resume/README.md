# Résumé downloads

Two static, one-page PDF files are kept in this folder for future use:

| Version | File | Intended use |
| --- | --- | --- |
| ATS-friendly | `Resume_Debarghya_Manna.pdf` | Default résumé download; single-column layout with selectable text, standard headings and no tables, images or text boxes. |
| Website-themed | `Resume_Debarghya_Manna_Portfolio.pdf` | Matching the portfolio's warm-paper, ink, green, sky and orange visual theme. |

The header and contact-page résumé button download the ATS-friendly version. The contact page and mobile menu also link to the website-themed version.

Download paths are configured in `src/data/socialLinks.js`:

- `contact.resume` → `Resume_Debarghya_Manna.pdf`
- `contact.resumeThemed` → `Resume_Debarghya_Manna_Portfolio.pdf`

To replace either resume later, keep the same filename or update its `href` and `filename` values in that file. Keep both as PDFs so the download behaviour stays predictable.
