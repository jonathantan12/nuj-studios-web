import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "../_components/PageHero";
import Breadcrumbs from "../_components/Breadcrumbs";
import { RESOURCE_LINKS } from "@/lib/site-config";
import { getSortedBlogPosts } from "@/lib/blog-posts";

const TITLE = "Resources";
const DESCRIPTION =
  "Blog posts, FAQs and a plain-English glossary covering web development, SEO and AI search for Singapore SMEs.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/resources" },
  openGraph: { images: ["/og.png"],
    title: `${TITLE} | nuj studios`,
    description: DESCRIPTION,
    url: "/resources",
    type: "website",
  },
};

export default function ResourcesPage() {
  const recentPosts = getSortedBlogPosts().slice(0, 3);

  return (
    <main>
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Resources" }]} />
      <PageHero
        title="Everything we've written down."
        intro="Blog posts, answers to common questions, and a glossary of the terms we use, all in one place."
      />

      <section>
        <div className="card-grid">
          {RESOURCE_LINKS.map((link) => (
            <Link key={link.href} href={link.href} className="card">
              <h3>{link.label}</h3>
              <p>{link.short}</p>
            </Link>
          ))}
        </div>
      </section>

      <section>
        <div className="section-head">
          <h2>Start with your question</h2>
        </div>
        <div className="card-grid card-grid-2">
          <div className="card">
            <h3><Link href="/pricing">What will a website cost me?</Link></h3>
            <p>The setup fee, the monthly plan and what each includes.</p>
          </div>
          <div className="card">
            <h3><Link href="/services/seo">Why can nobody find us on Google?</Link></h3>
            <p>What SEO and AI SEO cover, and what we measure.</p>
          </div>
          <div className="card">
            <h3><Link href="/services/web-development">Which pages should our site have?</Link></h3>
            <p>A starting page list for a service business.</p>
          </div>
          <div className="card">
            <h3><Link href="/services/ai-automation">What can we automate?</Link></h3>
            <p>Common first tasks, and when not to bother.</p>
          </div>
        </div>
      </section>

      <section className="process">
        <div className="section-head">
          <h2>From the blog</h2>
        </div>
        <div className="card-grid">
          {recentPosts.map((post) => (
            <Link key={post.slug} href={`/blog/${post.slug}`} className="card">
              <div className="card-meta">
                <span className="card-tag">{post.category}</span>
                <span>{post.readTime}</span>
              </div>
              <h3>{post.title}</h3>
              <p>{post.description}</p>
            </Link>
          ))}
        </div>
        <div className="section-cta">
          <Link className="btn btn-outline" href="/blog">
            View all posts
          </Link>
        </div>
      </section>
    </main>
  );
}
