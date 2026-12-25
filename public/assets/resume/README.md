# Your résumé goes here

Drop your résumé file into this folder and the site will serve it — no generation, no build step.

**Expected path:** `public/assets/resume/Debarghya-Manna-Resume.pdf`

The site links to that exact path from the header, the mobile menu and the contact page
(`src/data/socialLinks.js` → `contact.resume.href`).

If you name the file something else, change two things in `src/data/socialLinks.js`:

```js
resume: {
  href: "/assets/resume/your-file-name.pdf",
  filename: "your-file-name.pdf",
  ...
}
```

Keep it a PDF so the download behaviour stays predictable.
