import type { Metadata } from "next";
import Link from "next/link";
import HeroArt from "./_components/HeroArt";
import ServiceIcon from "./_components/ServiceIcon";
import FAQSection from "./_components/FAQSection";
import { HOME_FAQS } from "@/lib/faqs";
import { SERVICES } from "@/lib/services";
import { PRICING } from "@/lib/pricing";
import { WHATSAPP_URL } from "@/lib/site-config";

export const metadata: Metadata = {
  title: { absolute: "Website Design, SEO & AI SEO Singapore | nuj studios" },
  description:
    "Websites that bring in enquiries for Singapore SMEs. SEO and AI SEO, S$900 setup and S$250 a month with hosting, blog posts and reporting. Book a call.",
};

export default function Home() {
  return (
    <main id="top">
      <section className="hero">
        <div className="hero-inner">
          <h1>
            Get found on <span className="accent">Google</span> and{" "}
            <span className="accent">AI search</span>.
          </h1>
          <p className="hero-sub">
            nuj studios builds websites that bring in enquiries, then runs the SEO and AI SEO every
            month. One in-house Singapore team, since 2023.
          </p>
          <div className="hero-ctas">
            <a className="btn btn-dark" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
              Book a call
            </a>
            <Link className="btn btn-outline" href="/pricing">
              See pricing
            </Link>
          </div>
        </div>
        <HeroArt />
      </section>

      <section className="capabilities">
        <div className="cap-inner">
          <div className="cap">
            <span className="mono">AI first</span>
            <p>We find where AI genuinely helps your business, before we build anything.</p>
          </div>
          <div className="cap">
            <span className="mono">Built in-house</span>
            <p>Every system, AI workflow and line of code handled in-house.</p>
          </div>
          <div className="cap">
            <span className="mono">One team</span>
            <p>AI, web, content, SEO and automation, under one team.</p>
          </div>
        </div>
      </section>

      <section id="why-us">
        <div className="section-head">
          <h2>One in-house team to help you grow.</h2>
        </div>
        <div className="prose">
          <p>
            Most SMEs are priced out of proper AI and digital work, or sold tools nobody on their
            team understands. nuj studios has been the in-house alternative for Singapore SMEs
            since 2023: one small team with backgrounds in software engineering, cloud solutions
            and artificial intelligence, working directly with you from strategy to
            implementation.
          </p>
          <ul>
            <li>
              <strong>Custom AI solutions.</strong> We find where AI genuinely helps your
              business, then build and wire it in.
            </li>
            <li>
              <strong>Website development, content management and Google SEO.</strong> Built and
              managed by the same team, not handed off between vendors.
            </li>
            <li>
              <strong>Digital solutions consulting.</strong> Honest advice on what your business
              actually needs, not the biggest package we can sell.
            </li>
            <li>
              <strong>Clear pricing.</strong> S$900 setup and S$250 a month for the website package,
              with a month-end report so you can see what you are paying for.
            </li>
          </ul>
        </div>
      </section>

      <section id="services">
        <div className="section-head">
          <h2>AI, web, content and SEO. One accountable team.</h2>
        </div>
        <div className="service-grid">
          {SERVICES.map((service) => (
            <Link key={service.slug} className="service-card" href={`/services/${service.slug}`}>
              <ServiceIcon slug={service.slug} />
              <h3>{service.name}</h3>
              <p>{service.short}</p>
            </Link>
          ))}
        </div>
        <div className="section-cta">
          <Link className="btn btn-outline" href="/services">
            Explore all services
          </Link>
        </div>
      </section>

      <section className="process" id="process">
        <div className="section-head">
          <h2>From scope call to a system you own.</h2>
        </div>
        <ol className="process-list">
          <li>
            <span className="mono step">01</span>
            <div>
              <h3>Scope call</h3>
              <p>We map what your business actually needs, not a generic package.</p>
            </div>
          </li>
          <li>
            <span className="mono step">02</span>
            <div>
              <h3>Build sprint</h3>
              <p>Our engineers build the site, content system and AI automations in parallel.</p>
            </div>
          </li>
          <li>
            <span className="mono step">03</span>
            <div>
              <h3>Ship and launch</h3>
              <p>Live in days, reviewed and tested by the people who built it.</p>
            </div>
          </li>
          <li>
            <span className="mono step">04</span>
            <div>
              <h3>Ongoing management</h3>
              <p>We keep it running: content and Google SEO, with a report at the end of each month.</p>
            </div>
          </li>
        </ol>
      </section>

      <section id="pricing">
        <div className="section-head">
          <h2>A website that brings in enquiries.</h2>
          <p>Built once, then run for you every month.</p>
        </div>
        <div className="card-grid card-grid-2">
          <div className="card">
            <h3>{PRICING.setup.display} setup</h3>
            <p>Up to 10 pages plus a blog, enquiry form, WhatsApp button and search basics.</p>
          </div>
          <div className="card">
            <h3>{PRICING.monthly.display}</h3>
            <p>Domain, hosting, 3 blog posts a week, SEO, AI SEO and a month-end report.</p>
          </div>
        </div>
        <div className="section-cta">
          <Link className="btn btn-outline" href="/pricing">
            See what is included
          </Link>
        </div>
      </section>

      <section id="proof">
        <div className="section-head">
          <h2>See how it comes together.</h2>
          <p>
            Illustrative case studies showing how we approach AI, web, content and automation
            projects for Singapore SMEs.
          </p>
        </div>
        <div className="section-cta">
          <Link className="btn btn-outline" href="/case-studies">
            View case studies
          </Link>
        </div>
      </section>

      <section className="band">
        <div className="section-head">
          <h2>What a website needs to bring in enquiries</h2>
          <p>We build for all three, then check the numbers each month.</p>
        </div>
        <div className="card-grid">
          <div className="card">
            <h3>Be found</h3>
            <p>Pages that match what buyers search for, a complete Google Business Profile and clear answers AI tools can read.</p>
          </div>
          <div className="card">
            <h3>Be trusted</h3>
            <p>Real photos, plain prices or price factors, and honest answers to the questions people hesitate over.</p>
          </div>
          <div className="card">
            <h3>Be easy to contact</h3>
            <p>WhatsApp, call and form buttons on every page, and a reply while the person is still interested.</p>
          </div>
        </div>
      </section>

      <FAQSection faqs={HOME_FAQS} />

      <section className="cta-band" id="contact">
        <div>
          <h2>Let&apos;s build the system your business runs on.</h2>
          <p>No outsourcing, no handoffs. Talk directly to the team that builds it.</p>
          <a className="btn btn-dark" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
            Book a call
          </a>
        </div>
      </section>
    </main>
  );
}
