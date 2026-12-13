import type { Metadata } from "next";
import PageHero from "../_components/PageHero";
import Breadcrumbs from "../_components/Breadcrumbs";
import FAQSection from "../_components/FAQSection";
import WhatsAppButton from "../_components/WhatsAppButton";
import { CONTACT_EMAIL, WHATSAPP_URL } from "@/lib/site-config";

const TITLE = "Contact";
const DESCRIPTION =
  "Get in touch with nuj studios, a boutique digital team based in Singapore, working with SMEs on web, content, SEO and automation.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/contact" },
  openGraph: { images: ["/og.png"],
    title: `${TITLE} | nuj studios`,
    description: DESCRIPTION,
    url: "/contact",
    type: "website",
  },
};

export default function ContactPage() {
  return (
    <main>
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Contact" }]} />
      <PageHero
        title="Let's talk about what you're building."
        intro="Singapore-based, working with SMEs across the island. Tell us what you're working with and we'll scope it honestly, even if that means telling you what you don't need."
      >
        <div className="hero-ctas">
          <a className="btn btn-dark" href={`mailto:${CONTACT_EMAIL}`}>
            Email {CONTACT_EMAIL}
          </a>
          <WhatsAppButton />
        </div>
      </PageHero>

      <section>
        <div className="card-grid">
          <div className="card">
            <h3>Email</h3>
            <p>
              <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
            </p>
            <p>The fastest way to reach us directly, no contact form queue.</p>
          </div>
          <div className="card">
            <h3>WhatsApp</h3>
            <p>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                +65 8979 1210
              </a>
            </p>
            <p>Message Vivian directly for a quick reply, no need to wait for email.</p>
          </div>
          <div className="card">
            <h3>Location</h3>
            <p>Singapore</p>
            <p>Working with SMEs across the island, remote-friendly for everything after kickoff.</p>
          </div>
          <div className="card">
            <h3>Response time</h3>
            <p>Within one business day</p>
            <p>We reply personally. You won&apos;t hear from a bot or a ticket system.</p>
          </div>
        </div>
      </section>

      <section className="process">
        <div className="section-head">
          <h2>Three steps, no sales deck.</h2>
        </div>
        <ol className="process-list">
          <li>
            <span className="mono step">01</span>
            <div>
              <h3>You tell us what you need</h3>
              <p>A quick email or call about what you&apos;re working with and what&apos;s not working today.</p>
            </div>
          </li>
          <li>
            <span className="mono step">02</span>
            <div>
              <h3>We scope it honestly</h3>
              <p>A clear, specific proposal, not a generic package, and not upsold beyond what you actually need.</p>
            </div>
          </li>
          <li>
            <span className="mono step">03</span>
            <div>
              <h3>We get to work</h3>
              <p>Direct access to the people building your systems, from kickoff through ongoing management.</p>
            </div>
          </li>
        </ol>
      </section>

      <FAQSection
        title="Before you message us"
        faqs={[
          { question: "Is the first call free?", answer: "Yes. It is a short conversation to understand your business, with no obligation." },
          { question: "Do I need a brief prepared?", answer: "No. Knowing what you sell, who buys it and what is not working is enough." },
          { question: "Can we talk on WhatsApp instead of a call?", answer: "Yes. Many enquiries start and are settled there." },
          { question: "What happens after the call?", answer: "You get a clear proposal setting out what we would do and what it costs. You decide whether to go ahead." },
        ]}
      />

      <section>
        <div className="section-head">
          <h2>Helpful to tell us</h2>
          <p>Not required, but it makes the first call more useful.</p>
        </div>
        <div className="prose">
          <ul>
            <li>What your business does and who your customers are</li>
            <li>Your current website or social media pages, if you have them</li>
            <li>How enquiries reach you today, and what gets missed</li>
            <li>What you want to be different in six months</li>
          </ul>
        </div>
      </section>
    </main>
  );
}
