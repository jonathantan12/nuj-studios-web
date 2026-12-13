import type { Metadata } from "next";
import PageHero from "../_components/PageHero";
import Breadcrumbs from "../_components/Breadcrumbs";
import FAQSection from "../_components/FAQSection";
import { PRICING } from "@/lib/pricing";
import { WHATSAPP_URL } from "@/lib/site-config";

const TITLE = "Website Pricing Singapore";
const DESCRIPTION = `Lead-generating websites for Singapore SMEs: ${PRICING.setup.display} setup and ${PRICING.monthly.display}, with domain, hosting, blog posts, SEO and monthly reporting.`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/pricing" },
  openGraph: { images: ["/og.png"], title: `${TITLE} | nuj studios`, description: DESCRIPTION, url: "/pricing", type: "website" },
};

const FAQS = [
  {
    question: "What does the setup fee cover?",
    answer: `The ${PRICING.setup.display} one-off fee covers designing, writing and launching a website of up to 10 pages plus a blog, with an enquiry form, WhatsApp button and the search basics.`,
  },
  {
    question: "Why is there a 6-month contract?",
    answer:
      "Search visibility builds over months, not days. Six months gives enough data to review what is working, using your month-end reports.",
  },
  {
    question: "Who owns the domain and content?",
    answer: "You do.",
  },
  {
    question: "What do you need from us?",
    answer:
      "Photos of your work, the facts about your business (services, areas you cover, opening hours, contact details) and someone who can approve the pages.",
  },
  {
    question: "Do you guarantee a first-page ranking?",
    answer:
      "No. Nobody can honestly guarantee search rankings. We will try our best to monitor your traffic and performance, and we show you the numbers every month.",
  },
];

export default function PricingPage() {
  return (
    <main>
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Pricing" }]} />
      <PageHero
        title="Get found on Google and AI search."
        intro="A website built to bring in enquiries, managed for you every month. One setup fee, one monthly fee."
        art={
          <div className="price-tiles">
            <div>
              <strong>{PRICING.setup.display}</strong>
              <span>one-off setup</span>
            </div>
            <div>
              <strong>S${PRICING.monthly.amount}</strong>
              <span>a month, {PRICING.contractMonths}-month contract</span>
            </div>
          </div>
        }
      >
        <div className="hero-ctas">
          <a className="btn btn-outline" href="/downloads/nuj-studios-website-package.pdf" download>
            Download the PDF
          </a>
        </div>
      </PageHero>

      <section>
        <div className="section-head">
          <h2>{PRICING.setup.display} one-off setup</h2>
          <p>A full website built to capture leads.</p>
        </div>
        <div className="card-grid card-grid-2">
          {PRICING.setupGroups.map((group) => (
            <div key={group.title} className="card">
              <h3>{group.title}</h3>
              <ul>
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="process">
        <div className="section-head">
          <h2>{PRICING.monthly.display}</h2>
          <p>We run your website and keep building your visibility. {PRICING.contractMonths}-month contract.</p>
        </div>
        <div className="prose">
          <ul>
            {PRICING.monthlyIncludes.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section>
        <div className="section-head">
          <h2>Add-ons</h2>
          <p>Quoted separately, when you are ready to grow further.</p>
        </div>
        <div className="card-grid card-grid-2">
          {PRICING.addOns.map((group) => (
            <div key={group.title} className="card">
              <h3>{group.title}</h3>
              <ul>
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="prose">
          <h3>Terms</h3>
          <ul>
            {PRICING.notes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="band">
        <div className="section-head">
          <h2>What the first six months look like</h2>
          <p>A typical plan. Timing depends on how quickly facts, photos and approvals come in.</p>
        </div>
        <div className="prose-table-wrap data-table">
          <table>
            <thead>
              <tr>
                <th scope="col">When</th>
                <th scope="col">What we do</th>
                <th scope="col">What you do</th>
              </tr>
            </thead>
            <tbody>
              <tr><th scope="row">Setup</th><td>Scope, write, design and launch the site</td><td>Share facts and photos, review once</td></tr>
              <tr><th scope="row">Month 1</th><td>Check indexing, start publishing, first report</td><td>Tell us which enquiries are good ones</td></tr>
              <tr><th scope="row">Months 2 and 3</th><td>Publish for missing searches, improve weak pages</td><td>Send new work and common questions</td></tr>
              <tr><th scope="row">Months 4 to 6</th><td>Build on what brings enquiries, review the results with you</td><td>Decide what to change or add next</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <FAQSection faqs={FAQS} />

      <section className="cta-band">
        <h2>Tell us about your business.</h2>
        <p>Message us on WhatsApp and we will take it from there.</p>
        <a className="btn btn-dark" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
          Book a call
        </a>
      </section>
    </main>
  );
}
