import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "../_components/PageHero";
import Breadcrumbs from "../_components/Breadcrumbs";
import { CLIENT_INDUSTRIES } from "@/lib/clients";

const TITLE = "Clients";
const DESCRIPTION =
  "Who nuj studios is built for: Singapore SMEs across F&B, professional services, retail, healthcare, trades and education.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/clients" },
  openGraph: { images: ["/og.png"],
    title: `${TITLE} | nuj studios`,
    description: DESCRIPTION,
    url: "/clients",
    type: "website",
  },
};

export default function ClientsPage() {
  return (
    <main>
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Clients" }]} />
      <PageHero
        title="Singapore SMEs who want to own their systems, not rent them."
        intro="We work best with founder-led and small teams who want one accountable partner across web, content, SEO and automation, not a rotating cast of subcontractors."
      />

      <section>
        <div className="section-head">
          <h2>Industries we build for</h2>
        </div>
        <div className="card-grid">
          {CLIENT_INDUSTRIES.map((industry) => (
            <div key={industry.name} className="card">
              <h3>{industry.name}</h3>
              <p>{industry.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <div className="section-head">
          <h2>What each kind of business needs from a website</h2>
          <p>How we would approach each one. Your own customers&apos; questions come first.</p>
        </div>
        <div className="card-grid">
          <div className="card">
            <h3>Food and beverage</h3>
            <p>Menu, opening hours, location and booking in one tap. A Google Business Profile that matches the site.</p>
          </div>
          <div className="card">
            <h3>Professional services</h3>
            <p>A page for each service, who it suits, the first-meeting process and plain answers about fees.</p>
          </div>
          <div className="card">
            <h3>Retail and e-commerce</h3>
            <p>Clear product categories, delivery and returns, and an easy way to ask before buying.</p>
          </div>
          <div className="card">
            <h3>Healthcare and wellness</h3>
            <p>Treatments and practitioners explained carefully, within the advertising rules that apply to your profession.</p>
          </div>
          <div className="card">
            <h3>Trades and home services</h3>
            <p>Service areas, what affects a quote, photos of real jobs and a fast WhatsApp button.</p>
          </div>
          <div className="card">
            <h3>Education and tuition</h3>
            <p>Levels and subjects, class format, schedules, fees and how a trial lesson works.</p>
          </div>
        </div>
      </section>

      <section className="process">
        <div className="section-head">
          <h2>What makes a good fit</h2>
          <p>We&apos;re a young studio, so ask us directly for references.</p>
        </div>
        <ol className="process-list">
          <li>
            
            <div>
              <h3>Customers search before they buy</h3>
              <p>If people look up your kind of service on Google or ask an AI tool, search visibility is worth working on.</p>
            </div>
          </li>
          <li>
            
            <div>
              <h3>Enquiries are how you win work</h3>
              <p>A form, WhatsApp button or phone call is the next step for your customer.</p>
            </div>
          </li>
          <li>
            
            <div>
              <h3>You can share your facts and photos</h3>
              <p>We write the pages, but the details that make your business different come from you.</p>
            </div>
          </li>
        </ol>
      </section>

      <section className="cta-band">
        <div>
          <h2>Think you&apos;d be a good fit?</h2>
          <p>Tell us about your business, and we&apos;ll tell you honestly if we&apos;re the right partner.</p>
          <Link className="btn btn-dark" href="/contact">
            Book a call
          </Link>
        </div>
      </section>
    </main>
  );
}
