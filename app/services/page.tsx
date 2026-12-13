import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "../_components/PageHero";
import Breadcrumbs from "../_components/Breadcrumbs";
import ServiceIcon from "../_components/ServiceIcon";
import FAQSection from "../_components/FAQSection";
import { SERVICES } from "@/lib/services";
import { SERVICES_FAQS } from "@/lib/faqs";
import { SITE_URL } from "@/lib/site-config";

const TITLE = "SEO, AI SEO & Website Services Singapore";
const DESCRIPTION =
  "SEO, AI SEO, website development, content management and AI automation for Singapore SMEs, from one in-house team. See what each covers and where to start.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/services" },
  openGraph: { images: ["/og.png"],
    title: `${TITLE} | nuj studios`,
    description: DESCRIPTION,
    url: "/services",
    type: "website",
  },
};

export default function ServicesPage() {
  return (
    <main>
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Services" }]} />
      <PageHero
        title="SEO, AI SEO and website services for Singapore SMEs."
        intro="Most agencies hand you between specialists and subcontractors. We keep AI solutions, web development, content management, SEO and AI SEO under one in-house team, so nothing gets lost in translation."
      />
      <section>
        <div className="card-grid card-grid-2">
          {SERVICES.map((service) => (
            <Link key={service.slug} href={`/services/${service.slug}`} className="card">
              <ServiceIcon slug={service.slug} />
              <h3>{service.name}</h3>
              <p>{service.short}</p>
            </Link>
          ))}
        </div>
      </section>

      <section>
        <div className="section-head">
          <h2>What are SEO and AI SEO?</h2>
        </div>
        <div className="prose">
          <p>
            <strong>SEO</strong> (search engine optimisation) is the work that helps your pages show
            up when people search on Google. It covers a site Google can crawl, clear titles and
            headings, useful content and a complete Google Business Profile.
          </p>
          <p>
            <strong>AI SEO</strong> helps AI answer tools understand and cite your business. It adds
            direct answers to real questions, structured data and consistent business details. No
            one controls what these tools say, so we check monthly and report what we see.
          </p>
          <p>
            <Link href="/services/seo">See our SEO and AI SEO service</Link>
          </p>
        </div>
      </section>

      <section className="band">
        <div className="section-head">
          <h2>The four services side by side</h2>
        </div>
        <div className="prose-table-wrap data-table">
          <table>
            <thead>
              <tr>
                <th scope="col">Service</th>
                <th scope="col">What you get</th>
                <th scope="col">How it is charged</th>
              </tr>
            </thead>
            <tbody>
              <tr><th scope="row">Web development</th><td>A website built to bring in enquiries, then run monthly</td><td>Website package: setup and monthly fee</td></tr>
              <tr><th scope="row">SEO and AI SEO</th><td>Fixes and new pages so buyers can find you</td><td>Basics in the package, larger work quoted</td></tr>
              <tr><th scope="row">Content</th><td>Planned, written and published articles and posts</td><td>Blog in the package, social quoted</td></tr>
              <tr><th scope="row">AI automation</th><td>Repetitive tasks handled by software, with a person in charge</td><td>Quoted by scope</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="process">
        <div className="section-head">
          <h2>Where to start</h2>
          <p>Pick the problem that sounds most like yours.</p>
        </div>
        <div className="card-grid card-grid-2">
          {[
            ["No website, or an outdated one", "Start with web development. It is the base that search and content build on.", "web-development"],
            ["A website nobody finds", "Start with SEO: fix what blocks search engines, then fill the content gaps.", "seo"],
            ["No time to keep publishing", "Start with content management, so posts go out while you serve customers.", "content-marketing"],
            ["Too much repetitive admin", "Start with AI automation on one task, such as enquiry replies or reminders.", "ai-automation"],
          ].map(([title, text, slug]) => (
            <Link key={slug} href={`/services/${slug}`} className="card">
              <h3>{title}</h3>
              <p>{text}</p>
            </Link>
          ))}
        </div>
      </section>

      <FAQSection faqs={SERVICES_FAQS} />

      <section className="cta-band">
        <h2>Want a website that brings in enquiries?</h2>
        <p>See the setup fee, the monthly plan and everything in it.</p>
        <Link className="btn btn-dark" href="/pricing">
          View pricing
        </Link>
      </section>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ItemList",
            itemListElement: SERVICES.map((service, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: service.name,
              url: `${SITE_URL}/services/${service.slug}`,
            })),
          }).replace(/</g, "\\u003c"),
        }}
      />
    </main>
  );
}
