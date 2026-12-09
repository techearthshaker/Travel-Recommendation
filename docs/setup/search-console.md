# Google Search Console

Shows which searches bring people to the site, which pages Google has indexed, and any problems
with the structured data on the guides.

## You do

1. Go to Google Search Console and **Add property → Domain**, entering your domain.
2. Add the `TXT` record it gives you at your registrar, then click **Verify**. (A domain property
   covers `www`, the bare domain, `http` and `https` together.)
3. Once the sitemap exists (roadmap week 5), go to **Sitemaps** and submit `sitemap.xml`.
4. Optionally, do the same in Bing Webmaster Tools, which can import from Search Console.

## Send back

Nothing. Add the date to the tracking list in [README.md](README.md).

## Worth checking after launch

- **Pages:** published guides should be indexed. Drafts carry `noindex` on purpose and should
  show as "Excluded by noindex".
- **Enhancements:** FAQ and breadcrumb data from the guides should show no errors.
- **Performance:** the queries people use, to refresh the top 10 pages (roadmap week 11).
