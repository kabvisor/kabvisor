# Kabvisor website

Static website for **Kabvisor — Strategy & Market Entry**. Plain HTML, CSS and JavaScript: no build step, no dependencies, no secrets in the repository.

## Publish on GitHub Pages
1. Create a free GitHub account (turn on two-factor authentication) and a new **public** repository, for example `kabvisor-website`.
2. Upload everything in this folder to the repository root (or `git push`). Keep the `.github` folder.
3. Repository **Settings → Pages → Build and deployment → Source: GitHub Actions**. The included workflow publishes the site on every push to `main`.
4. Your site appears at `https://<your-username>.github.io/kabvisor-website/`.

## Use the domain kabvisor.com
1. Buy the domain. At your registrar add these DNS records: four `A` records for `@` pointing to `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`, and a `CNAME` record for `www` pointing to `<your-username>.github.io`.
2. Add a file named `CNAME` at the repository root containing one line: `kabvisor.com`. (Add it only after the DNS is set, because once it exists the github.io address redirects to the domain.)
3. In **Settings → Pages**, enter `kabvisor.com` as the custom domain and tick **Enforce HTTPS**.

## Make the contact form work
GitHub Pages has no server, so the form posts to a form service.
1. Create a free form at formspree.io and copy its endpoint.
2. In `index.html`, replace `https://formspree.io/f/YOUR_FORM_ID` in `data-endpoint` with your endpoint. Check `data-mail` too.
3. Until that is done, the form opens the visitor's email app as a fallback.

## Before you go live
- Complete the bracketed items in `privacy.html` and `legal.html`.
- Replace the placeholder text in the case-study cards with your real details.
- Confirm the contact address `contact@kabvisor.com` exists.

## Security notes
- No credentials or API keys live in this repository. Never commit any.
- GitHub Pages cannot send custom HTTP headers. The pages include a Content Security Policy as a meta tag. For full header control (HSTS, frame protection), put the domain behind Cloudflare (free).
- Protect `main`: Settings → Branches → require pull requests, and keep two-factor authentication on.
- The form includes a hidden trap field and client-side checks. Formspree adds spam filtering.

## Structure
`index.html` home page · `assets/css/style.css` styles · `assets/js/` scripts · `assets/img/` logo and icons · `privacy.html`, `legal.html`, `404.html` · `.github/workflows/pages.yml` deployment.

## SEO checklist (do these after the site is live)
Built in: unique titles and descriptions, one H1 per page, canonical URLs, Open Graph and Twitter cards, structured data (Organization, WebSite, ProfessionalService, FAQ, Service, Breadcrumbs), `sitemap.xml`, `robots.txt`, three indexable service pages, fast static pages, mobile-first layout, accessible markup.

1. **Domain first.** The canonical URLs, sitemap and structured data all use `https://kabvisor.com/`. Connect the domain before you ask Google to index, or search engines will see a mismatch.
2. **Google Search Console** (search.google.com/search-console): add the property for `kabvisor.com`, verify it with the DNS TXT record, then submit `https://kabvisor.com/sitemap.xml` and request indexing of the home page and the three service pages. Do the same in **Bing Webmaster Tools**.
3. **Test:** run the home page through PageSpeed Insights (pagespeed.web.dev) and Google's Rich Results Test (search.google.com/test/rich-results). Fix anything flagged.
4. **Link the profiles.** Create the LinkedIn company page and link to kabvisor.com; add the LinkedIn URL to the `sameAs` list in the structured data in `index.html` (`"sameAs":["https://www.linkedin.com/company/..."]`). Use the same name, wording and logo everywhere.
5. **Publish content.** Search engines reward useful pages. Add insight articles (two a month, as in your roadmap) as new pages such as `insights/morocco-turkiye-fta.html`, link them from the home page and add them to `sitemap.xml`. One article per target topic and market is the most effective SEO work you can do.
6. **Earn links.** Chambers of commerce, partner firms, associations and event pages that mention you with a link to kabvisor.com are the strongest ranking signal for a new site.
7. **Languages.** When you add a French version, put it in `/fr/`, add `hreflang` links between the two versions and add both to the sitemap.
8. Review Search Console monthly: queries, pages, indexing errors.

No one can guarantee a ranking. A new domain usually needs several weeks to be indexed and several months to rank for competitive searches.
