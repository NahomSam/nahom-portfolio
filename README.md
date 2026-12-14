# Nahom Tadesse — Portfolio

Personal portfolio for Nahom Samuel Tadesse, targeting remote SDR and marketing associate roles. Plain static site: no build step, no framework.

Live at https://nahom.getwisetutors.com

| File | Purpose |
| --- | --- |
| `index.html` | Whole page: hero, proof strip, about, case studies, experience, project, live GitHub projects, skills, contact |
| `styles.css` | Styling + animations: hero entrance, scroll-reveal, hover micro-interactions (responsive, accessible, reduced-motion aware) |
| `script.js` | Scroll-reveal, animated proof counters, header shadow/hero parallax, and live GitHub repo cards fetched from the GitHub API (featured: Weg-School-System, Clinic-File-Search, GetWise-website — card titles open the live sites (weg/clinic/getwisetutors.com), GitHub is the secondary link; static fallback if the API is unavailable/rate-limited). Site content works without JS |

## Deploy (Cloudflare Workers static assets, free)

1. Create a GitHub repo (e.g. `nahom-portfolio`), upload these files.
2. Cloudflare → Workers & Pages → Create → connect the repo → deploy (no build command).
3. Worker → Domains → Add Domain → `nahom.getwisetutors.com`.
4. Every push to the repo auto-deploys.

## Contact

- Email: nahomackermann@gmail.com
- LinkedIn: https://www.linkedin.com/in/nahom-tadesse99
- GitHub: https://github.com/NahomSam
- GetWise Tutoring: https://getwisetutors.com


## CV download

The Download CV button links to `/Nahom-Tadesse-CV.pdf`. The PDF is binary, so it must be uploaded to the repo root via the GitHub web UI (Add file → Upload files) rather than the text-only snapshot push. Local copy: `Nahom-Tadesse-CV.pdf` in this folder.
