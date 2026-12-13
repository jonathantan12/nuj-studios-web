import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "../_components/PageHero";
import Breadcrumbs from "../_components/Breadcrumbs";
import { CASE_STUDIES } from "@/lib/case-studies";

const TITLE = "Case Studies";
const DESCRIPTION =
  "How nuj studios approaches web development, SEO and AI automation briefs for Singapore SMEs, plus real, in-house builds like our own AI agent harness.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/case-studies" },
  openGraph: { images: ["/og.png"],
    title: `${TITLE} | nuj studios`,
    description: DESCRIPTION,
    url: "/case-studies",
    type: "website",
  },
};

export default function CaseStudiesPage() {
  return (
    <main>
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Case Studies" }]} />
      <PageHero
        title="How we approach real SME briefs."
        intro="Most of these are illustrative sample projects, not completed client engagements: a preview of how we'd approach briefs like these. A few are real, in-house builds, labeled as such. Ask us for references on a call."
      />
      <section>
        <div className="card-grid">
          {CASE_STUDIES.map((study) => (
            <Link key={study.slug} href={`/case-studies/${study.slug}`} className="card">
              <div className="card-meta">
                <span className="card-tag">{study.industry}</span>
              </div>
              <h3>{study.title}</h3>
              <p>{study.summary}</p>
            </Link>
          ))}
        </div>
      </section>
      <section className="band">
        <div className="section-head">
          <h2>How to read these</h2>
          <p>Illustrative projects show our thinking. They are not client results, and the pages say which is which.</p>
        </div>
        <div className="card-grid">
          <div className="card">
            <h3>The problem</h3>
            <p>What the business is struggling with, in the owner&apos;s terms.</p>
          </div>
          <div className="card">
            <h3>The approach</h3>
            <p>What we would build or change, and why in that order.</p>
          </div>
          <div className="card">
            <h3>What to measure</h3>
            <p>The signals that would show it is working: enquiries, search visibility or time saved.</p>
          </div>
        </div>
      </section>

      <section className="cta-band">
        <h2>Have a similar problem?</h2>
        <p>Tell us what is not working, and see what the website package includes.</p>
        <Link className="btn btn-dark" href="/pricing">
          View pricing
        </Link>
      </section>
    </main>
  );
}
