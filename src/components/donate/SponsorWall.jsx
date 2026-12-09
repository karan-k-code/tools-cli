import { Award, Sparkles } from "lucide-react";

export default function SponsorWall({ sponsors }) {
  const sponsorsList = Array.isArray(sponsors) ? sponsors : [];

  return (
    <div className="sponsors-wall">
      <div className="sponsors-wall-header">
        <div>
          <h3 className="sponsors-wall-title">Sponsor Wall of Fame</h3>
          <p className="sponsors-wall-subtitle">
            Thank you to our developers and backers who help keep Tools CLI free.
          </p>
        </div>
        <span className="sponsors-count-badge">
          {sponsorsList.length} {sponsorsList.length === 1 ? "Sponsor" : "Sponsors"}
        </span>
      </div>

      {sponsorsList.length === 0 ? (
        <div className="sponsors-empty-box">
          <div className="sponsors-empty-icon">
            <Sparkles size={20} />
          </div>
          <h4>Be the first featured sponsor</h4>
          <p>
            No sponsors listed yet. Support Tools CLI above to claim the first
            spot on the Wall of Fame.
          </p>
        </div>
      ) : (
        <div className="sponsors-grid">
          {sponsorsList.map((sp, idx) => (
            <div key={idx} className="sponsor-card">
              <div className="sponsor-card-header">
                <span className="sponsor-name">
                  <Award size={14} style={{ color: "var(--utils-color)" }} />
                  {sp.name}
                </span>
                <span className="sponsor-amount">{sp.amount}</span>
              </div>
              <p className="sponsor-message">&ldquo;{sp.message}&rdquo;</p>
              <span className="sponsor-date">{sp.date}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
