import type { BlogBlock, BlogPost, InlineNode } from "./blog-posts";
import type { CaseStudy } from "./case-studies";

const t = (text: string): InlineNode => ({ type: "text", text });
const a = (text: string, href: string): InlineNode => ({ type: "link", text, href });
const p = (...parts: (string | InlineNode)[]): BlogBlock => ({
  type: "p",
  text: parts.length === 1 && typeof parts[0] === "string" ? parts[0] : parts.map((x) => (typeof x === "string" ? t(x) : x)),
});
const h2 = (text: string): BlogBlock => ({ type: "h2", text });
const ul = (...items: string[]): BlogBlock => ({ type: "ul", items });
const ol = (...items: string[]): BlogBlock => ({ type: "ol", items });
const faq = (...qa: [string, string][]): BlogBlock => ({
  type: "faq",
  items: qa.map(([question, answer]) => ({ question, answer })),
});

const CASE = "/case-studies/bridal-studio-funnel-tracking";
const PILLAR = "/blog/how-we-approach-funnel-tracking";
const WHO = "Nuj Studios is a Singapore digital agency for SMEs, covering websites, content, Google SEO and AI SEO.";
const FROM = p("Our thinking here comes partly from ", a("work on a bridal studio", CASE), " that our own team runs.");

export const FUNNEL_CASE_STUDY: CaseStudy = {
  slug: "bridal-studio-funnel-tracking",
  title: "Showing a bridal studio where its enquiries come from",
  metaTitle: "Funnel Tracking Case Study: Bridal Studio",
  industry: "Bridal",
  kind: "internal",
  summary:
    "A bridal studio could see visitors but not which ones became enquiries. How we made the path visible, and what still cannot be measured.",
  challenge:
    "Visitors arrived from search, ads, social and AI assistants, but the business could not tell which of them went on to enquire.",
  approach: [
    "Looked at the whole path, from first click to paying customer",
    "Agreed which actions count as real interest",
    "Checked that the ad platform was aiming at those actions",
    "Wrote down, in plain language, what is measured and what is not",
  ],
  outcome:
    "Enquiry actions are now measured and the ads are pointed at better signals. It is too early to report a change in bookings.",
  services: ["seo", "web-development"],
  content: [
    p("This is a business our own team runs, not a client engagement. It is a setup story: there is no uplift to report yet."),
    h2("What was the problem?"),
    p("The studio had traffic from search, ads, social media and AI assistants. It could not say which of these led to an enquiry."),
    p("The ad reports looked healthy, but most of what they counted as a conversion was someone simply opening a page. A good-looking cost per result was hiding how little was known."),
    h2("What did the path look like?"),
    {
      type: "flow",
      steps: [
        { label: "Discovery", detail: "Search, ads, social media and AI assistants", status: "Tracked" },
        { label: "Visit", detail: "Where people came from and what they looked at", status: "Tracked" },
        { label: "Interest", detail: "Actions that show someone wants to talk or book", status: "Tracked" },
        { label: "Booking", detail: "An appointment is made", status: "Not connected" },
        { label: "Sale", detail: "The customer attends and pays", status: "Not connected" },
      ],
    },
    h2("How did we approach it?"),
    p("We started from the business question, which enquiries turn into customers, and worked backwards to the data. Each number had to answer something the owner would act on."),
    p("We then separated strong signals from weak ones. Opening a page is weak. Reaching out or moving to book is stronger. A confirmed booking is stronger still."),
    h2("What is still open?"),
    p("Interest is not the same as a sale. Connecting bookings and payments back to where the customer started is the next stage, and it needs the business's own records and customers' consent."),
    h2("Read more"),
    { type: "ul", items: [[a("How we approach funnel tracking", PILLAR)], [a("What makes an ad conversion worth counting", "/blog/which-ad-conversions-are-worth-counting")]] },
  ],
};

const base = { date: "2026-12-23", updated: "2026-12-23", author: "The Nuj Studios team" };
const contact = p("To talk about your own business, see our ", a("SEO and AI SEO service", "/services/seo"), " or ", a("get in touch", "/contact"), ".");

export const FUNNEL_POSTS: BlogPost[] = [
  {
    ...base,
    slug: "how-we-approach-funnel-tracking",
    title: "How We Approach Funnel Tracking for Small Businesses",
    seoTitle: "Funnel Tracking for SMEs | Nuj Studios",
    description: "How we help a small business see the path from search or ad to customer, the factors that decide what can be measured, and where the limits are.",
    readTime: "3 min read",
    category: "Analytics",
    tags: ["funnel tracking Singapore", "conversion tracking for SMEs", "digital marketing measurement"],
    content: [
      p("We start with the decision you need to make, then measure only what helps you make it. For most owners that decision is where to spend the next dollar and hour."),
      p(WHO),
      h2("What do we look at?"),
      {
        type: "table",
        headers: ["Stage", "The question"],
        rows: [
          ["Discovery", "Where do people first find you?"],
          ["Interest", "What do they do that shows real intent?"],
          ["Enquiry", "How do they reach you?"],
          ["Sale", "Which of them become customers?"],
        ],
      },
      h2("Which factors shape the result?"),
      ul(
        "How customers buy: online, by appointment or after a chat.",
        "Where the sale happens, and whether that system can share information.",
        "How many enquiries you get, since small numbers need more time to read.",
        "How much your team is willing to record by hand.",
        "What customers have agreed to."
      ),
      h2("What will tracking not do?"),
      p("It will not follow every person perfectly. People change devices, ask friends and walk in. Good tracking gives a reliable direction, and asking customers fills some of the gap."),
      FROM,
      contact,
    ],
  },
  {
    ...base,
    slug: "which-ad-conversions-are-worth-counting",
    title: "What Makes an Ad Conversion Worth Counting?",
    seoTitle: "Which Ad Conversions Matter? | Nuj Studios",
    description: "A low cost per conversion can be misleading. The factors we weigh when deciding which actions your ads should be judged and optimised on.",
    readTime: "2 min read",
    category: "Google Ads",
    tags: ["ad conversion tracking", "Google Ads for SMEs", "cost per enquiry"],
    content: [
      p("A conversion is worth counting when it shows a person moved closer to buying. Arriving on a page usually does not."),
      p(WHO),
      h2("Why does this matter?"),
      p("Ad platforms look for more of whatever you tell them is a success. Tell them page views are success and you can get many visitors who never enquire."),
      h2("What do we weigh?"),
      ul(
        "Effort: did the person have to do something deliberate?",
        "Closeness to money: how often does this action lead to a sale?",
        "Volume: is there enough of it for the platform to learn from?",
        "Duplication: is the same interest being counted twice?",
        "Honesty: would you be happy to pay for this action on its own?"
      ),
      h2("Questions owners ask"),
      faq(
        ["Why did our conversions drop after a clean-up?", "Because weaker actions stopped being counted. The figure is smaller and more meaningful."],
        ["Is there one correct setup?", "No. It depends on how your customers buy and how many enquiries you receive."]
      ),
      FROM,
      contact,
    ],
  },
  {
    ...base,
    slug: "measuring-enquiries-for-appointment-businesses",
    title: "Why Bookings Are the Hardest Step to Measure",
    seoTitle: "Measuring Appointment Bookings | Nuj Studios",
    description: "For studios, clinics and other appointment businesses: why the booking and the sale often slip out of view, and what affects closing that gap.",
    readTime: "2 min read",
    category: "Analytics",
    tags: ["appointment business marketing", "booking tracking", "bridal studio marketing"],
    content: [
      p("The booking is hard to measure because it often happens somewhere your website cannot see: a scheduling tool, a chat or a phone call."),
      p(WHO),
      h2("Where does the trail usually break?"),
      ul(
        "The customer moves to another company's booking page.",
        "They message or call instead of booking online.",
        "They book weeks after first visiting, on another device.",
        "The sale is made in person."
      ),
      h2("What affects how far we can close the gap?"),
      p("It depends on the tools you book with, how consistently your team records each enquiry, how long customers take to decide, and what they consent to. Sometimes a simple habit at the front desk beats a technical build."),
      FROM,
      contact,
    ],
  },
  {
    ...base,
    slug: "measuring-chat-enquiries",
    title: "When Customers Message Instead of Filling in a Form",
    seoTitle: "Measuring Chat Enquiries | Nuj Studios",
    description: "Many Singapore customers enquire by WhatsApp or chat. What that means for measuring your marketing, and the factors that decide what you can learn.",
    readTime: "2 min read",
    category: "Analytics",
    tags: ["WhatsApp marketing Singapore", "chat enquiries", "lead measurement"],
    content: [
      p("A tap on a chat button shows interest, but it is not yet a conversation. We treat the two as separate numbers."),
      p(WHO),
      h2("Why does the difference matter?"),
      p("Some people open a chat and never send anything. Judging a channel on taps alone can favour the one that brings curious visitors over the one that brings buyers."),
      h2("What decides how much you can learn?"),
      ul(
        "How many places on your site lead into chat.",
        "Whether your team notes how each person found you.",
        "Response time, which affects how many chats become bookings.",
        "Privacy: collect only what you need."
      ),
      FROM,
      contact,
    ],
  },
  {
    ...base,
    slug: "ai-visibility-and-enquiries",
    title: "AI Visibility: Being Named Is Not the Same as Being Chosen",
    seoTitle: "AI Visibility for SMEs | Nuj Studios",
    description: "How we look at AI SEO for small businesses: whether assistants mention you, whether people arrive from them, and whether they go on to enquire.",
    readTime: "3 min read",
    category: "AI SEO",
    tags: ["AI SEO Singapore", "AI search visibility", "ChatGPT visibility"],
    content: [
      p("AI visibility has three separate questions: does an assistant mention you, do people click through, and do they enquire. One number cannot answer all three."),
      p(WHO),
      h2("What do we look at?"),
      ul(
        "The questions your customers would ask an assistant.",
        "Which businesses and sources the answers name.",
        "Whether your own pages give clear, checkable facts.",
        "Visits that arrive from assistants, and what those visitors do."
      ),
      h2("Which factors are outside your control?"),
      p("Answers change between tools, dates and wording. Nobody can guarantee a mention. In the bridal studio work, assistant visits were a small share of traffic: real enough to watch, too small to draw conclusions from."),
      p("See also ", a("SEO vs AI search for Singapore SMEs", "/blog/seo-vs-ai-search-what-singapore-smes-need-to-know"), "."),
      contact,
    ],
  },
  {
    ...base,
    slug: "seo-results-beyond-rankings",
    title: "SEO Results Beyond Rankings: Does Search Bring Enquiries?",
    seoTitle: "SEO Beyond Rankings | Nuj Studios",
    description: "Rankings and clicks are only part of SEO. How we connect search visibility to enquiries, and the factors that affect how long it takes to show.",
    readTime: "2 min read",
    category: "SEO",
    tags: ["SEO results Singapore", "SEO and conversions", "Google SEO for SMEs"],
    content: [
      p("Search work is useful when it brings people who go on to enquire. Ranking higher for a phrase nobody buys from changes little."),
      p(WHO),
      h2("How do we connect search to enquiries?"),
      p("We look at what people search for, which page they land on and whether they take a next step. A page that draws visitors but leads nowhere gets a different fix from a page nobody finds."),
      h2("What affects how long it takes?"),
      ul(
        "How established your website is.",
        "How strong the competition is for the searches that matter.",
        "Whether people already know your name.",
        "Seasonality in your trade.",
        "How quickly changes can be made and reviewed."
      ),
      FROM,
      contact,
    ],
  },
];
