import HeroArt from "./HeroArt";

const PANELS: Record<string, { label: string; rows: [string, string][] }> = {
  "content-marketing": {
    label: "This week's publishing plan",
    rows: [
      ["Monday", "Blog post: answers a customer question"],
      ["Tuesday", "Social post: recent work"],
      ["Wednesday", "Blog post: pricing explained"],
      ["Friday", "Blog post and newsletter"],
    ],
  },
  "ai-automation": {
    label: "What happens after an enquiry",
    rows: [
      ["9:14pm", "New enquiry arrives on WhatsApp"],
      ["9:14pm", "Reply sent with your availability"],
      ["9:15pm", "Customer added to your CRM"],
      ["Next day", "Follow-up reminder for your team"],
    ],
  },
};

/** Decorative picture of what each service produces. */
export default function ServiceArt({ slug }: { slug: string }) {
  if (slug === "seo") return <HeroArt />;

  const panel = PANELS[slug];
  return (
    <div className="hero-art" aria-hidden="true">
      {panel ? (
        <div className="art-card">
          <strong className="art-title">{panel.label}</strong>
          {panel.rows.map(([when, what]) => (
            <div key={what} className="art-row">
              <b>{when}</b>
              <span>{what}</span>
            </div>
          ))}
        </div>
      ) : (
        <div className="art-browser">
          <div className="art-bar">
            <i></i>
            <i></i>
            <i></i>
            <span>yourbusiness.com.sg</span>
          </div>
          <div className="art-page">
            <em className="art-headline"></em>
            <em></em>
            <em></em>
            <u>Enquire on WhatsApp</u>
            <div className="art-tiles">
              <s></s>
              <s></s>
              <s></s>
            </div>
          </div>
        </div>
      )}
      <small className="art-note">Illustration only</small>
    </div>
  );
}
