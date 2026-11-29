# Olympia official website

Official website for **Olympia: The Divine Sons of Olympus**, by **PMW Studio™**. Prepared for GitHub Pages at **https://studio.pmwvisuals.com**; local preview remains available.

## Preview

Run `node server.mjs` in this folder and open `http://127.0.0.1:4175`. Alternatively, double-click `start-preview.cmd`.

`node build.mjs` generates static HTML and assets in `dist`. `node check.mjs` checks the generated pages, links, anchors, brand assets and release/contact behaviour. npm aliases are also included for computers with npm installed. Only Node.js is needed; no dependencies need installing. The existing game, Unity builds and GitHub configuration are unchanged.

## Editing

- `build.mjs`: page copy, shared navigation/footer, SVG wordmarks and page generation.
- `assets/site.css`: layout and responsive identity.
- `assets/greek-theme.css`: classical marble, bronze and olive finish, with original meander and laurel SVG ornaments.
- `assets/site.js`: mobile navigation and email composition.
- `structures.mjs`: information and original vector studies for 19 places, including all twelve temples. The guide supports categories, search, shareable destination links and a clickable overview. All entries remain readable without JavaScript.

The site includes no gameplay footage or screenshots. The homepage uses existing project title artwork, explicitly labelled concept artwork. Original logos and a symbolic world diagram are SVGs. Font licences are included under `assets/fonts`.

## Contact

The form prepares an email to **manvirupemitha@gmail.com** and provides a copyable fallback. It does not send mail, store submissions, or require API keys. The visitor chooses “Open email app” and sends the message themselves. Automated tests must not send email.

## Before a public launch

`publication.json` supplies the intended custom domain for canonical links, sharing metadata, robots.txt, sitemap.xml and the generated CNAME. This is a separate website repository; game source and APKs are not included. The previous `.openai` manifest is retained only in the original local workspace and excluded from the GitHub export.

## GitHub Pages deployment

1. Create the public repository `pmwvisuals/olympia-website` and upload the website source, assets and `.github/workflows/pages.yml` to `main`.
2. In the repository's **Settings → Pages → Build and deployment**, choose **GitHub Actions**. Run **Publish Olympia website** from the Actions tab if the initial run took place before Pages was enabled.
3. In **Settings → Pages → Custom domain**, save `studio.pmwvisuals.com`. The repository setting is required; GitHub ignores CNAME files for Actions-based publishing.
4. At the DNS provider for `pmwvisuals.com`, create a **CNAME** with name **olympia**, target **pmwvisuals.github.io**, and the provider's default TTL. Do not change the main site's `@` or `www` records. Do not include the repository name in the CNAME target.
5. When GitHub's DNS check succeeds and the certificate is available, enable **Enforce HTTPS**. Check the home page, `/structures.html`, an interactive destination, and `/sitemap.xml`.

The workflow builds and validates the site with Node.js 24, uploads only `dist`, and deploys the Pages artifact. It needs no API keys or third-party hosting credentials. Generated pages use relative asset links, so the default project URL can also display them during setup; canonical and sitemap URLs point to the intended custom domain.

Official references: [Pages workflows](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages), [custom subdomains](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site).

Public downloads remain pending. Do not expose internal APKs until the public release is approved and tested. Add the verified build URL, version, device guidance, installation instructions and known issues together.

The current site loads no analytics, ads or tracking cookies. AdSense readiness is not an approval guarantee. Before enabling ads, complete the actual public-site review, update the privacy notice with the real services and hosting practices, configure applicable consent management, and add the real publisher configuration. Do not reuse another site’s ad IDs.

The PMW Studio™ page and roadmap describe intent, not registered company status, funding, commercial traction or promised launch dates. Check final branding and artwork rights before commercial publication.
