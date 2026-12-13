# Edit the wording below, then run:  python3 scripts/deck/build.py
# Named copy:  python3 scripts/deck/build.py --for "Company Name"
# Needs: pip install playwright, plus Google Chrome. Prices here are not read from lib/pricing.ts.
import pathlib, sys, tempfile
from playwright.sync_api import sync_playwright
HERE = pathlib.Path(__file__).resolve().parent
PUBLIC = HERE.parents[1] / "public" / "downloads"
WORK = pathlib.Path(tempfile.mkdtemp())
TOTAL = 7

def li(items): return "<ul>" + "".join(f"<li>{i}</li>" for i in items) + "</ul>"
def page(n, section, title, body):
    return (f'<section class="page"><div class="kicker">{section}</div><h2>{title}</h2>{body}'
            f'<footer><span><b>nuj studios</b> &nbsp;|&nbsp; nujstudios.com</span><span>{n}</span></footer></section>')
def take(t): return f'<div class="take">{t}</div>'
def table(cls, heads, rows):
    return (f'<div class="tbl {cls}"><div class="tr th">' + "".join(f"<div>{h}</div>" for h in heads) + "</div>"
            + "".join('<div class="tr">' + "".join(f"<div>{c}</div>" for c in r) + "</div>" for r in rows) + "</div>")
def cols(items):
    return '<div class="cols">' + "".join(f'<div class="col"><h4>{h}</h4>{li(i)}</div>' for h, i in items) + "</div>"
def num(n): return f'<span class="num">{n}</span>'

cover = """<section class="page cover">
 <div class="brand"><em>{ }</em> nuj studios</div>
 <div class="ct"><div class="kicker">LEAD WEBSITE PACKAGE</div><h1>Get found on <span>Google</span> and <span style="white-space:nowrap">AI search</span></h1>
  <p class="lead">SEO and AI SEO for your business</p>
  <p>A website built to bring in enquiries, managed for you every month.</p>__FOR__</div>
 <div class="ring r1"></div><div class="ring r2"></div>
 <div class="ui search"><i></i><span>best service near me</span><b>Search</b></div>
 <div class="ui result"><small>yourbusiness.com.sg</small><h5>Your Business</h5><div class="bar w1"></div><div class="bar w2"></div><div class="chips"><u>WhatsApp</u><u>Call</u><u>Enquire</u></div></div>
 <div class="ui ai"><small>AI ANSWER</small><p>One option to consider is <b>Your Business</b>.</p><div class="bar w3"></div></div>
 <div class="ui ping"><i></i>New enquiry received</div>
 <div class="by">Singapore &nbsp;|&nbsp; nujstudios.com &nbsp;|&nbsp; Illustration only</div></section>"""

pages = [cover,
 page(2, "THE PROBLEM", "Enquiries can be lost at <em>three points</em> before a customer speaks to you",
   '<div class="flow">' + "".join(f'<div class="step"><div class="chev">{s}</div><h3>{h}</h3></div>' for s, h in [
     ("1 &nbsp;Search", "Customers search online and find your competitors first"),
     ("2 &nbsp;Visit", "Your website is missing, outdated or hard to use on a phone"),
     ("3 &nbsp;Enquire", "Enquiries get lost or answered late")]) + "</div>"
   + take("To win more enquiries, fix all three: be found, look credible and reply in time.")),
 page(3, "SETUP", "For S$900, you get a full website built to <em>capture leads</em>",
   cols([("Website", ["Up to 10 pages plus a blog", "Mobile friendly", "Page writing from your photos and business facts", "One round of revisions before launch"]),
         ("Lead capture", ["Enquiry form", "WhatsApp button", "Click-to-call"]),
         ("Search", ["Keyword research and on-page SEO", "AI search basics: FAQs and structured data", "Google Search Console and Analytics", "Optional: Google Business Profile setup"]),
         ("Launch", ["Domain setup", "Hosting setup", "SSL security"])])
   + '<div class="price"><strong>S$900</strong><span>one-off setup fee</span></div>'),
 page(4, "MONTHLY CARE", "For S$250 a month, we run your website and keep <em>building your visibility</em>",
   table("t5", ["Area", "What you get", "How often"], [
     ["<b>Account manager</b>", "Dedicated account manager, replies within 1 business day", "Ongoing"],
     ["<b>Website</b>", "Domain name (one .com or .sg), hosting, SSL, backups, security updates, uptime checks and fixes", "Ongoing"],
     ["<b>Blog content</b>", "New blog posts for your website", "3 a week"],
     ["<b>Website changes</b>", "Small text and photo changes", "Up to 1 hour a month"],
     ["<b>SEO</b>", "On-page updates and keyword tracking", "Ongoing"],
     ["<b>AI SEO</b>", "FAQ and structured data updates, check on whether AI tools mention your business", "Monthly"],
     ["<b>Google Business Profile</b> (optional)", "Profile updates", "Twice a month"],
     ["<b>Report</b>", "Google Search clicks and impressions, top search terms, enquiries received, next month's plan", "Month end"]])
   + '<div class="price"><strong>S$250</strong><span>per month, 6-month contract to track performance</span></div>'),
 page(5, "ADD-ONS", "When you are ready to <em>grow further</em>, we can add more",
   cols([("AI automation", ["WhatsApp auto-replies", "Follow-up reminders", "Lead tracking"]),
         ("AI consulting", ["Find which tasks are worth automating", "A short written plan"]),
         ("Marketing", ["Social media management", "Ads management (ad spend paid by you)"]),
         ("Website", ["Extra pages", "Online shop"])])
   + take("Add-ons are quoted separately.")),
 page(6, "NEXT STEP", "Start with your <em>free online check-up</em>",
   '<div class="two"><div class="panel"><h3>Message us on WhatsApp or send an email</h3>'
   '<a class="btn solid" href="https://wa.me/6589791210?text=Hi%20Vivian%2C%20I%27d%20like%20a%20free%20online%20check-up.">WhatsApp +65 8979 1210</a>'
   '<a class="btn" href="mailto:admin@nujstudios.com?subject=Free%20online%20check-up">admin@nujstudios.com</a></div>'
   '<div class="terms"><h4>Terms</h4>' + li(["6-month contract, so we can review performance over the 6 months", "You own your domain and content", "We cannot guarantee search rankings, but we will try our best to monitor your traffic and performance"]) + "</div></div>"),
]

CSS = """
@page{size:1280px 720px;margin:0}
:root{--navy:#050d26;--blue:#0a66ff;--teal:#4d94ff;--line:#dde3ea;--tint:#f3f5f8;--text:#435062}
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:Inter,sans-serif;color:var(--text);-webkit-print-color-adjust:exact;print-color-adjust:exact}
h1,h2{font-family:'Space Grotesk',sans-serif;color:var(--navy);letter-spacing:-.01em}
.page{width:1280px;height:720px;padding:48px 64px;position:relative;overflow:hidden;background:#fff;break-after:page}
.kicker{font-size:13px;font-weight:600;letter-spacing:.14em;color:var(--blue);margin-bottom:12px}
h2{font-size:31px;line-height:1.2;font-weight:600;padding-bottom:20px;border-bottom:1px solid var(--line);margin-bottom:28px}
h3{font-size:21px;line-height:1.4;color:var(--navy);font-weight:600}
h4{font-size:17px;color:var(--navy);font-weight:600;padding:0 0 12px;border-bottom:2px solid var(--navy);margin-bottom:12px}
ul{list-style:none}li{font-size:16px;line-height:1.45;padding:7px 0 7px 18px;position:relative}
li:before{content:"";position:absolute;left:0;top:14px;width:7px;height:7px;background:var(--teal)}
footer{position:absolute;left:64px;right:64px;bottom:26px;display:flex;justify-content:space-between;font-size:12px;color:#7b8598;border-top:1px solid var(--line);padding-top:12px}
footer b{color:var(--navy)}
.kicker,.th{font-family:'IBM Plex Mono',monospace}
.cover{padding:0;color:#d5dfea;background:radial-gradient(900px 700px at 88% 40%,#1250c4 0%,transparent 62%),linear-gradient(135deg,#050d26 0%,#08163c 55%,#0b2763 100%)}
.brand{position:absolute;left:72px;top:52px;font:600 22px 'Space Grotesk',sans-serif;color:#fff}.brand em{font:500 18px 'IBM Plex Mono';color:#fff;margin-right:6px}
.ct{position:absolute;left:72px;top:150px;width:620px;z-index:2}.cover .kicker{color:#a8c8ff;margin-bottom:22px}
.cover h1{color:#fff;font-size:66px;line-height:1.08;font-weight:700;margin-bottom:34px}.cover h1 span{color:#4d94ff}h2 em{font-style:normal;color:#0a72e8}.for{margin-top:34px;display:flex;align-items:flex-end;gap:14px;font:500 13px 'IBM Plex Mono';letter-spacing:.12em;color:#a8c8ff}.for b{font:600 24px 'Space Grotesk';letter-spacing:0;color:#fff;border-bottom:2px solid #4d94ff;min-width:360px;max-width:500px;padding:0 4px 4px;min-height:36px}
.lead{font-size:25px;color:#fff;margin-bottom:12px;font-weight:500}.ct p{font-size:18px;line-height:1.6}
.by{position:absolute;left:72px;bottom:48px;font-size:13px;color:#a9bacd}
.orb{position:absolute;right:-150px;bottom:-190px;width:520px;height:520px;border-radius:50%;background:#3f7fff}
.ring{position:absolute;border:1px solid rgba(255,255,255,.14);border-radius:50%}
.r1{width:640px;height:640px;right:-60px;top:40px}.r2{width:460px;height:460px;right:30px;top:130px}
.ui{position:absolute;background:#fff;color:var(--text);border-radius:16px}
.search{right:96px;top:120px;width:450px;height:62px;border-radius:40px;display:flex;align-items:center;padding:0 9px 0 22px;font-size:17px;gap:14px}
.search i{width:15px;height:15px;border:2.5px solid var(--blue);border-radius:50%}.search span{flex:1}
.search b{background:var(--blue);color:#fff;font-size:14px;padding:13px 20px;border-radius:30px}
.result{right:150px;top:216px;width:420px;padding:26px 28px}
.result small{font:500 12px 'IBM Plex Mono';color:#72829a}.result h5{font:700 25px 'Space Grotesk';color:var(--blue);margin:6px 0 14px}
.bar{height:9px;border-radius:6px;background:#e3e9f0;margin-bottom:10px}.w1{width:100%}.w2{width:72%}.w3{width:60%;margin:14px 0 0}
.chips{display:flex;gap:8px;margin-top:18px}.chips u{text-decoration:none;font-size:13px;font-weight:600;border:1px solid var(--line);border-radius:20px;padding:7px 15px;color:var(--navy)}
.ai{right:66px;top:452px;width:370px;padding:20px 24px}.ai small{font:500 12px 'IBM Plex Mono';letter-spacing:.12em;color:var(--teal)}.ai p{font-size:16px;margin-top:8px;line-height:1.5}.ai b{color:var(--navy)}
.ping{right:390px;top:606px;padding:14px 20px;border-radius:40px;font-size:14px;font-weight:600;color:var(--navy);display:flex;align-items:center;gap:10px}
.ping i{width:10px;height:10px;border-radius:50%;background:#19c37d}
.flow{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin-top:24px}
.chev{color:#fff;font-weight:600;font-size:20px;padding:24px 34px;clip-path:polygon(0 0,calc(100% - 26px) 0,100% 50%,calc(100% - 26px) 100%,0 100%,22px 50%)}
.step:nth-child(1) .chev{background:var(--navy)}.step:nth-child(2) .chev{background:var(--blue)}.step:nth-child(3) .chev{background:#0087d1}
.step h3{background:var(--tint);margin:14px 26px 0 0;padding:28px 26px;min-height:170px}
.take{position:absolute;left:64px;right:64px;bottom:88px;background:var(--tint);border-left:5px solid var(--teal);padding:18px 24px;font-size:18px;font-weight:600;color:var(--navy)}
.tr{display:grid;align-items:center;border-bottom:1px solid var(--line)}
.th{border-bottom:2px solid var(--navy);font-size:13px;font-weight:600;color:var(--navy)}.th>div{padding-bottom:6px!important}
.t3 .tr{grid-template-columns:80px 1fr 1.3fr}.t3 .tr>div{padding:19px 12px;font-size:17px}
.t5 .tr{grid-template-columns:270px 1fr 190px}.t5 .tr>div{padding:5px 12px;font-size:15px;line-height:1.4}.t5 .tr:not(.th)>div:last-child{color:var(--blue);font-weight:600}
.t5 .tr:nth-child(odd):not(.th){background:var(--tint)}
.tbl b{color:var(--navy)}
.num{display:inline-flex;width:34px;height:34px;border-radius:50%;background:var(--blue);color:#fff;align-items:center;justify-content:center;font-weight:600}
.cols{display:grid;grid-template-columns:repeat(4,1fr);gap:28px}
.price{position:absolute;left:64px;right:64px;bottom:74px;background:var(--navy);color:#fff;padding:8px 28px;display:flex;align-items:center;justify-content:flex-end;gap:18px;font-size:16px}
.price strong{font:700 34px 'Space Grotesk',sans-serif}
.two{display:grid;grid-template-columns:1.1fr 1fr;gap:56px}
.panel{background:var(--navy);padding:40px;display:flex;flex-direction:column;gap:16px}.panel h3{color:#fff;margin-bottom:12px}
.btn{font-size:19px;font-weight:600;padding:18px 24px;border:1px solid #62778f;color:#fff;text-decoration:none}
.btn.solid{background:var(--teal);border-color:var(--teal);color:var(--navy)}
"""
import html as h
personal = "--for" in sys.argv
name = sys.argv[sys.argv.index("--for")+1].strip() if personal else ""
pages[0] = pages[0].replace("__FOR__", f'<div class="for">PREPARED FOR<b>{h.escape(name)}</b></div>' if personal else "")
suffix = "" if not personal else "-for-" + ("".join(c if c.isalnum() else "-" for c in name).strip("-") or "blank")
html = ('<!doctype html><html lang="en"><meta charset="utf-8"><title>Nuj Studios: Lead Website Package</title>'
  '<link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=IBM+Plex+Mono:wght@500&family=Inter:wght@400;500;600&display=swap" rel="stylesheet">'
  f'<style>{CSS}</style><body>{"".join(pages)}</body></html>')
(WORK/"deck.html").write_text(html)
out = HERE/"output"/f"website-package{suffix}.pdf" if personal else PUBLIC/"nuj-studios-website-package.pdf"
out.parent.mkdir(parents=True, exist_ok=True)
with sync_playwright() as p:
    b = p.chromium.launch(channel="chrome")
    pg = b.new_page(viewport={"width":1280,"height":720})
    pg.goto((WORK/"deck.html").as_uri(), wait_until="networkidle")
    pg.evaluate("document.fonts.ready")
    print("fonts ok:", pg.evaluate("[...document.fonts].some(f=>f.family.includes('Space Grotesk')&&f.status=='loaded')"))
    pg.pdf(path=str(out), width="1280px", height="720px", print_background=True)
    print("overflow:", pg.evaluate("""[...document.querySelectorAll('.page')].map((s,i)=>{const t=s.getBoundingClientRect().top,f=(s.querySelector('.take,.price,footer')||{getBoundingClientRect:()=>({top:1e6})}).getBoundingClientRect().top;
      const m=Math.max(...[...s.children].filter(c=>!['FOOTER','svg'].includes(c.tagName)&&!c.matches('.take,.price,.brand,.ct,.by,.ui,.orb,.ring')).map(c=>c.getBoundingClientRect().bottom));return m>f-8?i+1:0}).filter(Boolean)"""))
    print("saved", out)
    b.close()
