/** Long-form sections for each service page (also published in the Markdown version). */
export type ContentBlock =
  | { type: "cards"; heading: string; intro?: string; items: [title: string, text: string][] }
  | { type: "table"; heading: string; intro?: string; columns: string[]; rows: string[][] };

export const SERVICE_CONTENT: Record<
  string,
  { blocks: ContentBlock[]; faqs: { question: string; answer: string }[] }
> = {
  seo: {
    blocks: [
      {
        type: "cards",
        heading: "What the SEO work covers",
        intro: "Six areas. Most sites are weak in only some of them, so the audit decides where we start.",
        items: [
          ["Technical health", "Can Google reach and index your pages? We check the sitemap, robots file, redirects, duplicate addresses, broken links and how fast pages load on a phone."],
          ["Keywords and intent", "We list what buyers actually type, then group it by what they want: a price, a comparison, a provider nearby, or an explanation. Each group needs its own kind of page."],
          ["On-page work", "A clear title, description and main heading on every page, answers placed near the top, and links between related pages so nothing is left orphaned."],
          ["Local visibility", "For businesses serving an area: Google Business Profile categories, services, hours and photos, and the same name, address and phone number wherever you are listed."],
          ["AI SEO", "Direct answers to real questions, FAQ and structured data, and consistent facts about your business, so AI answer tools have something accurate to draw on."],
          ["Authority", "Links and mentions from places that make sense for you: suppliers, partners, associations and useful articles. We do not buy links."],
        ],
      },
      {
        type: "table",
        heading: "SEO, AI SEO and Google Ads compared",
        intro: "They solve different problems. Many businesses end up using more than one.",
        columns: ["", "SEO", "AI SEO", "Google Ads"],
        rows: [
          ["Where you appear", "Unpaid search results and maps", "Answers from AI tools", "Paid placements"],
          ["What you pay for", "The work", "The work", "Each click, plus management"],
          ["How soon", "Usually months", "Varies, and cannot be controlled", "As soon as ads are approved"],
          ["When you stop", "Gains can last, then fade without upkeep", "Depends on your content staying current", "Traffic stops"],
          ["Good for", "Steady enquiries over time", "Being named when people ask for options", "Testing demand or filling a quiet period"],
        ],
      },
      {
        type: "cards",
        heading: "Signs your search visibility needs work",
        items: [
          ["You only show up for your own name", "People who already know you can find you. People looking for what you sell cannot."],
          ["Pages get impressions but no clicks", "Google is showing the page, but the title and description do not earn the click, or it sits too far down."],
          ["Your map listing is thin", "Missing services, old hours or few photos make a competitor's listing the easier choice."],
          ["Traffic arrives but nobody enquires", "The wrong searches are reaching you, or the page gives no clear next step."],
        ],
      },
      {
        type: "table",
        heading: "What we measure each month",
        columns: ["Measure", "What it tells you"],
        rows: [
          ["Impressions", "How often you were shown in Google Search"],
          ["Clicks and click-through rate", "Whether your titles and descriptions earn the visit"],
          ["Search terms", "What people typed, and which of those are buyers"],
          ["Average position", "A rough direction of travel, not a target on its own"],
          ["Enquiries", "Whether any of it turns into business"],
        ],
      },
    ],
    faqs: [
      { question: "What affects how much SEO work a site needs?", answer: "The state of the site today, how many services and areas you want to be found for, how strong the businesses already ranking are, and whether new pages have to be written." },
      { question: "What do you need from us?", answer: "Access to Google Search Console, Analytics and your Business Profile if they exist, plus facts about your services, areas and customers." },
      { question: "Can a new website rank?", answer: "Yes, but it starts with no history. Specific searches, such as a service in a particular area, usually come before broad ones." },
      { question: "Will you need to rebuild our site?", answer: "Not always. We audit first. A rebuild is only worth it when the current site blocks the fixes that matter." },
    ],
  },
  "web-development": {
    blocks: [
      {
        type: "table",
        heading: "The pages a lead-generating website usually needs",
        intro: "We agree your list on the scope call. This is a sensible starting point for a service business, within the 10 pages in the package.",
        columns: ["Page", "The question it answers", "What goes on it"],
        rows: [
          ["Home", "Am I in the right place?", "What you do, who for, where, and how to enquire"],
          ["One page per service", "Do you do what I need?", "What is included, how it works, common questions"],
          ["Pricing or packages", "Can I afford this?", "Starting prices or what affects the price"],
          ["Past work", "Can you do it well?", "Real photos and short notes on real jobs"],
          ["About", "Who am I dealing with?", "The people, how long you have operated, how you work"],
          ["FAQ", "What could go wrong?", "Timelines, payment, warranty, cancellations"],
          ["Contact", "How do I reach you?", "Form, WhatsApp, phone, hours and service area"],
        ],
      },
      {
        type: "cards",
        heading: "What makes visitors get in touch",
        items: [
          ["Loads quickly on a phone", "Many of your visitors are on mobile data and will not wait for a heavy page."],
          ["Says what you do at the top", "A visitor should know your service and area without scrolling."],
          ["One obvious next step", "WhatsApp, call and form buttons in the places people decide."],
          ["Shows real work", "Your own photos and facts beat stock images and slogans."],
          ["Answers the awkward questions", "Price, timing and what happens if something goes wrong."],
          ["Can be measured", "Analytics and Search Console from day one, so changes are based on numbers."],
        ],
      },
      {
        type: "cards",
        heading: "When a redesign is worth it",
        items: [
          ["It is hard to use on a phone", "Text too small, buttons too close, forms that are painful to fill in."],
          ["You cannot update it", "Every small change needs someone you can no longer reach."],
          ["Google cannot read it properly", "Key content sits inside images, or pages are missing from search."],
          ["The business has moved on", "Your services, prices or customers changed and the site did not."],
        ],
      },
    ],
    faqs: [
      { question: "What is not included in the setup fee?", answer: "Extra pages beyond the package, online shops, social media management and ads are quoted separately." },
      { question: "Who writes the pages?", answer: "We do, using your photos and business facts. You check them for accuracy before launch." },
      { question: "Will my old Google rankings be affected by a new site?", answer: "They can be if old page addresses are dropped. We map old addresses to new ones so visitors and Google are redirected." },
      { question: "Can you add online booking or payments?", answer: "Often, yes. Tell us how you take bookings today and we will scope it as an add-on." },
    ],
  },
  "content-marketing": {
    blocks: [
      {
        type: "table",
        heading: "What we write, and when each one helps",
        columns: ["Content", "Helps the reader", "Helps you"],
        rows: [
          ["Price and cost guides", "Budget before asking", "Attracts people close to buying"],
          ["How-to and explainers", "Understand a problem", "Gets you found early"],
          ["Comparisons", "Choose between options", "Shows you are honest about trade-offs"],
          ["Project write-ups", "See how a job goes", "Proof that is specific to you"],
          ["Newsletters", "Stay informed", "Brings past customers back"],
          ["Social posts", "Follow your work", "Reuses what you already wrote"],
        ],
      },
      {
        type: "table",
        heading: "Example topics by type of business",
        intro: "Examples to show the approach. Your calendar comes from your own customers' questions.",
        columns: ["Business", "Example topics"],
        rows: [
          ["Home services", "How often should an aircon be serviced? What affects a repair quote?"],
          ["Food and beverage", "What to ask before booking a private dining room"],
          ["Tuition and education", "How to tell if a child needs tuition, and what a first lesson covers"],
          ["Professional services", "What documents to prepare before the first consultation"],
          ["Retail", "How to choose a size, care for a product or plan an order lead time"],
        ],
      },
      {
        type: "cards",
        heading: "What makes content worth publishing",
        items: [
          ["It answers one real question", "One clear topic per page, answered near the top."],
          ["It contains something only you know", "Your process, your observations, your photos."],
          ["It is accurate", "Facts about your business are checked with you, and we do not invent reviews or figures."],
          ["It leads somewhere", "A link to the service it relates to, and an easy way to ask."],
          ["It gets updated", "Old prices and dates are revisited, not left to mislead."],
          ["It is judged by results", "Topics that bring visits and enquiries get more attention."],
        ],
      },
    ],
    faqs: [
      { question: "Do you use AI to write?", answer: "AI helps with drafting and research. People check the facts and the tone, and nothing about your business is invented." },
      { question: "Can we approve posts before they go live?", answer: "Yes. Tell us how you want to review and we will build it into the schedule." },
      { question: "What if we have very little time?", answer: "A short call for facts and a shared folder for photos is usually enough to keep going." },
      { question: "Who owns the content?", answer: "You do." },
    ],
  },
  "ai-automation": {
    blocks: [
      {
        type: "table",
        heading: "Tasks SMEs often automate first",
        intro: "Examples. The right starting point depends on how often the task happens and what a mistake would cost.",
        columns: ["Task", "What the automation does", "Where a person stays involved"],
        rows: [
          ["Enquiry replies", "Answers common questions and collects details", "Quotes and unusual requests"],
          ["Follow-ups", "Sends reminders to leads that went quiet", "Deciding the offer"],
          ["Appointment booking", "Offers slots and confirms", "Exceptions and complaints"],
          ["Invoicing", "Prepares invoices and chases due dates", "Approving and disputes"],
          ["Data entry", "Moves details from forms into your CRM or sheet", "Checking flagged records"],
          ["Internal questions", "Finds answers in your own documents", "Confirming anything important"],
        ],
      },
      {
        type: "cards",
        heading: "When automation is not the answer",
        items: [
          ["The process keeps changing", "Settle how the work should be done first, then automate it."],
          ["It happens rarely", "A task done twice a month may never repay the setup."],
          ["A mistake is costly", "Keep a person approving anything involving money, health or legal commitments."],
          ["A simple tool already does it", "If your booking or accounting software has the feature, we will say so."],
        ],
      },
      {
        type: "cards",
        heading: "How we handle your data",
        items: [
          ["Only what the task needs", "We limit what an automation can read and change."],
          ["Clear about third parties", "You will know which outside services see your data before anything goes live."],
          ["Personal data", "Customer details are handled with your PDPA obligations in mind. You remain responsible for consent and notices."],
          ["An off switch", "Your team can pause an automation and take over."],
        ],
      },
    ],
    faqs: [
      { question: "How is this priced?", answer: "AI work is quoted by scope, separately from the website package, after we understand the task." },
      { question: "Can it reply on WhatsApp?", answer: "Yes, automated replies can run on WhatsApp through its business platform, which has its own rules and message fees." },
      { question: "What if the AI gives a wrong answer?", answer: "We test on real examples, limit what it may answer, and hand over to a person when it is unsure. No system is error free." },
      { question: "How do we know it is working?", answer: "We agree a simple measure before building, such as reply time or hours spent on the task, and compare." },
    ],
  },
};
