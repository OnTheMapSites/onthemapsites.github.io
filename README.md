# On The Map Sites website

Websites for local businesses in Little Rock, North Little Rock, Maumelle and Conway, Arkansas.
Plain HTML and CSS, no build step. `samples/` holds sample designs for **made-up** businesses, each labelled "Sample design".

## Where it's hosted
Free on **GitHub Pages**: https://onthemapsites.github.io/
- This repo (OnTheMapSites/website, private) is the working copy.
- The public copy that GitHub serves is OnTheMapSites/onthemapsites.github.io.
- To publish changes: `git push origin main` then `git push pages main`.

Because it's just plain files, the site can move to any host (Cloudflare Pages, Netlify, any web host) by uploading this folder.

## When you buy onthemapsites.com (about 10 minutes)
1. In this folder run: `python use-domain.py onthemapsites.com`
   (switches every link to the .com, adds the CNAME file, publishes)
2. At the place you bought the domain, open its DNS settings and add:

   | Type  | Name / Host | Value |
   |-------|-------------|-------|
   | A     | @           | 185.199.108.153 |
   | A     | @           | 185.199.109.153 |
   | A     | @           | 185.199.110.153 |
   | A     | @           | 185.199.111.153 |
   | CNAME | www         | onthemapsites.github.io |

   Delete any other A records for `@` (often a "parking page" record).
3. Wait up to an hour. On GitHub, open the onthemapsites.github.io repo, then Settings, then Pages,
   and tick **Enforce HTTPS** once it's available.

The old onthemapsites.github.io address then redirects to the .com automatically.
