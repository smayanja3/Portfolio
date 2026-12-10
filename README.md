# Swabira Mayanja — Portfolio

**Portfolio:** [swabira-mayanja.vercel.app](https://swabira-mayanja.vercel.app/)

Plain HTML, CSS and JavaScript. No build step. Vercel serves it as is.

## Files
| File | What it is |
|---|---|
| `index.html` | Home: hero, 4 selected projects, About, Work with me, Toolkit, Contact |
| `work.html` | All work, with filters (`work.html#live` opens on "Live apps") |
| `contact.html` | Contact page. The form opens the visitor's email app with their message filled in. |
| `resume.html` | Résumé page. Shows and downloads `resume.pdf`. |
| `resume.pdf` | Your résumé (the Download / Open buttons use this) |
| `image/resume.png` | Picture of your résumé shown on the page. If you update your résumé, replace both files. |
| `styles.css` | Colors, fonts, animations, light/dark themes (all colors are named tokens at the top) |
| `script.js` | Light/dark toggle, contact form, work filters |
| `image/` | Smaller copies of your 9 project screenshots (same names, ~1.9 MB total instead of ~14 MB) |

## To do
1. Copy everything into your Portfolio folder. Say yes to replacing the files, including the images.
2. Commit everything (including the image files marked **U** in VS Code), then push.

## Optional later
- **Contact form straight to your inbox:** make a free form at formspree.io, add `action="https://formspree.io/f/YOUR_ID" method="POST"` to the `<form>` in `contact.html`, and delete the "Contact form" block in `script.js`.
