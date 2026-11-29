"""Switch the website to your own domain in one step.

Run:  python use-domain.py onthemapsites.com
It swaps every onthemapsites.github.io link to your domain, adds the CNAME
file GitHub Pages needs, then commits and publishes. Then add the DNS records
listed in README.md at the place you bought the domain.
"""
import pathlib, subprocess, sys

if len(sys.argv) != 2:
    sys.exit("Usage: python use-domain.py yourdomain.com")
domain = sys.argv[1].lower().removeprefix("https://").removeprefix("http://").strip("/")
if domain.startswith("www."):
    domain = domain[4:]
here = pathlib.Path(__file__).parent
old = "https://onthemapsites.github.io/"
new = f"https://{domain}/"
changed = []
for f in list(here.glob("*.html")) + [here / "sitemap.xml", here / "robots.txt"]:
    s = f.read_text(encoding="utf-8")
    if old in s:
        f.write_text(s.replace(old, new), encoding="utf-8")
        changed.append(f.name)
(here / "CNAME").write_text(domain + "\n", encoding="utf-8")
print("Updated:", ", ".join(changed) or "nothing", "+ CNAME")
run = lambda *a: subprocess.run(["git", *a], cwd=here, check=True)
run("add", "-A")
run("commit", "-m", f"Use custom domain {domain}")
run("push", "origin", "main")
run("push", "pages", "main")
print(f"Published. Now add the DNS records from README.md, then visit {new}")
