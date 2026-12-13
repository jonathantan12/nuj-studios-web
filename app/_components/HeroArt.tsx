/** Decorative search-result illustration, matching the sales deck cover. */
export default function HeroArt() {
  return (
    <div className="hero-art" aria-hidden="true">
      <div className="art-search">
        <i></i>
        <span>best service near me</span>
        <b>Search</b>
      </div>
      <div className="art-card art-result">
        <small className="mono">yourbusiness.com.sg</small>
        <strong>Your Business</strong>
        <em></em>
        <em></em>
        <div className="art-chips">
          <u>WhatsApp</u>
          <u>Call</u>
          <u>Enquire</u>
        </div>
      </div>
      <div className="art-card art-ai">
        <small className="mono">AI ANSWER</small>
        <span>
          One option to consider is <b>Your Business</b>.
        </span>
      </div>
      <div className="art-ping">
        <i></i>New enquiry received
      </div>
      <small className="art-note mono">Illustration only</small>
    </div>
  );
}
