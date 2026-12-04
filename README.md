# Sideways Therapy
Static website, no build step or dependencies. Open index.html in a browser with the other files in the same folder. Google Fonts requires internet; fallback fonts are provided.

## Publish
1. Create a GitHub repository named sideways-therapy.
2. Upload the contents of this folder to the repository root (index.html, style.css, script.js, texture.svg). Commit.
3. In Cloudflare Workers & Pages, create a Pages project using the Git repository. Select no framework, leave build command empty, and use / (repository root) as build output directory. Deploy.
4. Use the generated pages.dev address or add a custom domain in the project settings.

## Customize
- Edit text in index.html. Add confirmed contact/social links in the community section.
- Colors are CSS variables at the top of style.css.
- Add your own artwork in an images folder and reference it from HTML or CSS. The existing hero has only texture, no illustrated subjects.
- No registration, mailing list, tracking or payments are implemented. The Join the Crew link scrolls to the community section.
