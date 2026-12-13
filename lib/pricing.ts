/** Single source for the published website package. Edit prices and inclusions here. */
export const PRICING = {
  setup: { amount: 900, display: "S$900" },
  monthly: { amount: 250, display: "S$250/month" },
  contractMonths: 6,
  setupGroups: [
    {
      title: "Website",
      items: [
        "Up to 10 pages plus a blog",
        "Mobile friendly",
        "Page writing from your photos and business facts",
        "One round of revisions before launch",
      ],
    },
    { title: "Lead capture", items: ["Enquiry form", "WhatsApp button", "Click-to-call"] },
    {
      title: "Search",
      items: [
        "Keyword research and on-page SEO",
        "AI search basics: FAQs and structured data",
        "Google Search Console and Analytics",
        "Optional: Google Business Profile setup",
      ],
    },
    { title: "Launch", items: ["Domain setup", "Hosting setup", "SSL security"] },
  ],
  monthlyIncludes: [
    "Dedicated account manager, with replies within 1 business day",
    "Domain name (one .com or .sg), hosting and SSL",
    "Backups, security updates, uptime checks and fixes",
    "3 new blog posts a week",
    "Small text and photo changes, up to 1 hour a month",
    "On-page SEO updates and keyword tracking",
    "AI SEO: FAQ and structured data updates, plus a monthly check on whether AI tools mention your business",
    "Google Business Profile updates twice a month (optional)",
    "Month-end report: Google Search clicks and impressions, top search terms, enquiries received and next month's plan",
  ],
  addOns: [
    { title: "AI automation", items: ["WhatsApp auto-replies", "Follow-up reminders", "Lead tracking"] },
    { title: "AI consulting", items: ["Find which tasks are worth automating", "A short written plan"] },
    { title: "Marketing", items: ["Social media management", "Ads management (ad spend paid by you)"] },
    { title: "Website", items: ["Extra pages", "Online shop"] },
  ],
  notes: [
    "6-month contract, so we can review performance over the 6 months.",
    "You own your domain and content.",
    "We cannot guarantee search rankings, but we will try our best to monitor your traffic and performance.",
    "Add-on services are quoted separately.",
  ],
};
