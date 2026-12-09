import { useState, useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import {
  Heart,
  Gift,
  CreditCard,
  DollarSign,
  User,
  ArrowLeft,
  QrCode,
  ShieldCheck,
  Sparkles,
  CheckCircle2,
  Terminal,
} from "lucide-react";
import { useSEO } from "../hooks/useSEO";
import CardPaymentForm from "./donate/CardPaymentForm";
import UpiPaymentForm from "./donate/UpiPaymentForm";
import PaymentSimulator from "./donate/PaymentSimulator";
import BackerCertificate from "./donate/BackerCertificate";
import SponsorWall from "./donate/SponsorWall";
import "./css/Donate.css";

const dollorPriceInrCurent = 95;

const IS_INDIA = (() => {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    return tz === "Asia/Calcutta" || tz === "Asia/Kolkata";
  } catch {
    return false;
  }
})();

const PRESETS = [
  { amount: 5, label: "Buy a Coffee ☕", desc: "Support ongoing hosting" },
  { amount: 15, label: "Backer Tier 🛡️", desc: "Recognized on sponsors wall" },
  { amount: 25, label: "Power User 🚀", desc: "Full backer certificate" },
  {
    amount: 50,
    label: "Developer Tier ⭐",
    desc: "Special recognition + certificate",
  },
  {
    amount: 100,
    label: "Sponsor Master 👑",
    desc: "Featured spotlight backer",
  },
];

const INDIA_PRESETS = [
  { amount: 100, label: "Buy a Coffee ☕", desc: "Support ongoing hosting" },
  { amount: 250, label: "Backer Tier 🛡️", desc: "Recognized on sponsors wall" },
  { amount: 500, label: "Power User 🚀", desc: "Full backer certificate" },
  {
    amount: 1000,
    label: "Developer Tier ⭐",
    desc: "Special recognition + certificate",
  },
  {
    amount: 2000,
    label: "Sponsor Master 👑",
    desc: "Featured spotlight backer",
  },
];

const ACTIVE_PRESETS = IS_INDIA ? INDIA_PRESETS : PRESETS;

const PAYMENT_METHODS = [
  { id: "upi", name: "UPI / QR Code", icon: <QrCode size={20} /> },
  { id: "card", name: "Credit Card", icon: <CreditCard size={20} /> },
  { id: "paypal", name: "PayPal", icon: <DollarSign size={20} /> },
];

const MOCK_SPONSORS = [];

export default function Donate({ onClose }) {
  useSEO({
    title: "Donate & Support - Tools Cli Project",
    description:
      "Support the development of Tools Cli, an open-source companion for terminal and developer CLI tools.",
    path: "donate",
  });

  const [sponsorType, setSponsorType] = useState("one-time");
  const [amountType, setAmountType] = useState("preset");
  const [selectedPreset, setSelectedPreset] = useState(IS_INDIA ? 250 : 15);
  const [customAmount, setCustomAmount] = useState("");
  const [donorName, setDonorName] = useState("");
  const [donorEmail, setDonorEmail] = useState("");
  const [donorMessage, setDonorMessage] = useState("");
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState("upi");

  // Simulation states
  const [isSimulating, setIsSimulating] = useState(false);
  const [simulationIndex, setSimulationIndex] = useState(0);
  const [simulationLogs, setSimulationLogs] = useState([]);
  const [isSuccess, setIsSuccess] = useState(false);
  const [copiedAddress, setCopiedAddress] = useState("");
  const [upiStatus, setUpiStatus] = useState("");

  // Card details states
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvv, setCardCvv] = useState("");
  const [cardName, setCardName] = useState("");
  const [isFlipped, setIsFlipped] = useState(false);

  const simulationSteps = useMemo(
    () => [
      { type: "info", text: "Initializing payment gateway API connection..." },
      { type: "info", text: "Connecting to secure bank verification host..." },
      {
        type: "info",
        text: `Constructing payload: Type = ${sponsorType.toUpperCase()}, Method = ${paymentMethod.toUpperCase()}`,
      },
      { type: "info", text: `Transmitting sponsor data package securely...` },
      {
        type: "warn",
        text: "Performing multi-factor anti-fraud verification check...",
      },
      { type: "info", text: "Transaction authorized by provider gateway!" },
      {
        type: "success",
        text: "Generating digital backer cryptographic certificate...",
      },
      {
        type: "success",
        text: "Finalizing donation record. Sponsor Wall updated.",
      },
      { type: "success", text: "Done! Thank you so much for your support." },
    ],
    [sponsorType, paymentMethod],
  );

  useEffect(() => {
    let timer;
    if (isSimulating && simulationIndex < simulationSteps.length) {
      timer = setTimeout(() => {
        setSimulationLogs((prev) => [
          ...prev,
          simulationSteps[simulationIndex],
        ]);
        setSimulationIndex((prev) => prev + 1);
      }, 700);
    } else if (isSimulating && simulationIndex === simulationSteps.length) {
      timer = setTimeout(() => {
        setIsSimulating(false);
        setIsSuccess(true);
      }, 500);
    }
    return () => clearTimeout(timer);
  }, [isSimulating, simulationIndex, simulationSteps]);

  const currencySymbol = IS_INDIA ? "₹" : "$";

  const activeAmount =
    amountType === "preset"
      ? selectedPreset
      : parseFloat(customAmount) || 0;

  // Scale INR amount by 20 to map to the equivalent USD tier correctly
  const activeUsdAmount = IS_INDIA ? activeAmount / 20 : activeAmount;

  const inrAmount = IS_INDIA
    ? activeAmount.toFixed(2)
    : (activeAmount * dollorPriceInrCurent).toFixed(2);
  const upiUrl = `upi://pay?pa=konshu@ptyes&pn=kOnshuPlant&am=${inrAmount}&cu=INR`;
  const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(upiUrl)}`;

  const activeTier = useMemo(() => {
    if (amountType === "custom") {
      return {
        label: "Custom Contribution ✨",
        desc: "Every contribution directly powers open-source CLI tools",
      };
    }
    return (
      ACTIVE_PRESETS.find((p) => p.amount === selectedPreset) ||
      ACTIVE_PRESETS[0]
    );
  }, [amountType, selectedPreset]);

  const activePaymentLabel =
    PAYMENT_METHODS.find((m) => m.id === paymentMethod)?.name || "UPI / QR Code";

  const handleCopyWallet = (address, key) => {
    navigator.clipboard.writeText(address);
    setCopiedAddress(key);
    setTimeout(() => setCopiedAddress(""), 2000);
  };

  const handleCardNumberChange = (e) => {
    let value = e.target.value.replace(/\D/g, "");
    if (value.length > 16) value = value.slice(0, 16);
    const matches = value.match(/\d{1,4}/g);
    const formatted = matches ? matches.join(" ") : "";
    setCardNumber(formatted);
  };

  const handleExpiryChange = (e) => {
    let value = e.target.value.replace(/\D/g, "");
    if (value.length > 4) value = value.slice(0, 4);
    if (value.length >= 2) {
      setCardExpiry(`${value.slice(0, 2)}/${value.slice(2)}`);
    } else {
      setCardExpiry(value);
    }
  };

  const handleCvvChange = (e) => {
    let value = e.target.value.replace(/\D/g, "");
    if (value.length > 3) value = value.slice(0, 3);
    setCardCvv(value);
  };

  const handleCardNameChange = (e) => {
    setCardName(e.target.value.toUpperCase());
  };

  const handleUpiPayClick = (app) => {
    let scheme;
    switch (app) {
      case "GPay":
        scheme = `tez://upi/pay?pa=konshu@ptyes&pn=kOnshuPlant&am=${inrAmount}&cu=INR`;
        break;
      case "PhonePe":
        scheme = `phonepe://pay?pa=konshu@ptyes&pn=kOnshuPlant&am=${inrAmount}&cu=INR`;
        break;
      case "Paytm":
        scheme = `paytmmp://pay?pa=konshu@ptyes&pn=kOnshuPlant&am=${inrAmount}&cu=INR`;
        break;
      case "BHIM":
        scheme = `bhim://pay?pa=konshu@ptyes&pn=kOnshuPlant&am=${inrAmount}&cu=INR`;
        break;
      default:
        scheme = `upi://pay?pa=konshu@ptyes&pn=kOnshuPlant&am=${inrAmount}&cu=INR`;
    }

    setUpiStatus(`Opening ${app}... Please complete payment in the app.`);
    setTimeout(() => setUpiStatus(""), 6000);

    try {
      const link = document.createElement("a");
      link.href = scheme;
      link.click();
    } catch (err) {
      console.warn("Direct protocol link redirection failed:", err);
    }
  };

  const handleDonateSubmit = (e) => {
    e.preventDefault();
    if (activeAmount <= 0) return;
    setIsSimulating(true);
    setSimulationIndex(0);
    setSimulationLogs([]);
  };

  const triggerMockCertificateDownload = () => {
    alert("Digital Backer Certificate downloaded! (Simulated)");
  };

  return (
    <div className="donate-panel-overlay">
      <div className="donate-shell">
        <div className="donate-topbar">
          <Link to="/" className="donate-back-pill">
            <ArrowLeft size={16} />
            <span>Back to Workspace</span>
          </Link>
          <span className="donate-open-badge">
            <Sparkles size={14} />
            <span>100% Open Source & Free</span>
          </span>
        </div>

        {!isSimulating && !isSuccess ? (
          <>
            {/* Hero Banner */}
            <header className="donate-hero-card">
              <div className="donate-heart-badge">
                <Heart size={30} fill="currentColor" />
              </div>
              <h1 className="donate-title">Support Tools CLI</h1>
              <p className="donate-tagline">
                Tools CLI is built to make command line mastery visual, fast, and
                accessible for everyone. Your support covers hosting, tool
                updates, and new interactive command builders.
              </p>
              <div className="donate-impact-pills">
                <span className="donate-impact-pill">
                  <Terminal size={14} /> 23+ CLI Builders
                </span>
                <span className="donate-impact-pill">
                  <ShieldCheck size={14} /> Zero Ads & Zero Paywalls
                </span>
                <span className="donate-impact-pill">
                  <Gift size={14} /> Instant Backer Certificate
                </span>
              </div>
            </header>

            {/* Main 2-Column Workspace */}
            <form id="donate-form" onSubmit={handleDonateSubmit} className="donate-layout-grid">
              {/* Left Column: Builder Form */}
              <div className="donate-container">
                {/* Step 1: Frequency */}
                <div className="donate-step-block">
                  <div className="donate-section-title">
                    <span className="donate-step-num">1</span>
                    <Gift size={16} style={{ color: "var(--ollama-color)" }} />
                    <span>Select Frequency</span>
                  </div>
                  <div className="donate-type-selector">
                    <div
                      className={`donate-type-card ${sponsorType === "one-time" ? "active" : ""}`}
                      onClick={() => setSponsorType("one-time")}
                    >
                      <span className="donate-type-name">One-time Donation</span>
                      <span className="donate-type-desc">
                        Make a single contribution today
                      </span>
                    </div>
                    <div
                      className={`donate-type-card ${sponsorType === "monthly" ? "active" : ""}`}
                      onClick={() => setSponsorType("monthly")}
                    >
                      <span className="donate-popular-badge">Recurring</span>
                      <span className="donate-type-name">Monthly Sponsor</span>
                      <span className="donate-type-desc">
                        Support ongoing development
                      </span>
                    </div>
                  </div>
                </div>

                {/* Step 2: Amount Selection */}
                <div className="donate-step-block">
                  <div className="donate-section-title">
                    <span className="donate-step-num">2</span>
                    <DollarSign
                      size={16}
                      style={{ color: "var(--ffmpeg-color)" }}
                    />
                    <span>Choose Support Tier</span>
                  </div>
                  <div className="donate-presets-grid">
                    {ACTIVE_PRESETS.map((preset) => (
                      <div
                        key={preset.amount}
                        className={`donate-preset-card ${amountType === "preset" && selectedPreset === preset.amount ? "active" : ""}`}
                        onClick={() => {
                          setAmountType("preset");
                          setSelectedPreset(preset.amount);
                        }}
                      >
                        <span className="donate-preset-amount">
                          {currencySymbol}
                          {preset.amount}
                        </span>
                        <span className="donate-preset-label">
                          {preset.label}
                        </span>
                        <span className="donate-preset-desc">{preset.desc}</span>
                      </div>
                    ))}
                    <div
                      className={`donate-preset-card ${amountType === "custom" ? "active" : ""}`}
                      onClick={() => setAmountType("custom")}
                    >
                      <span className="donate-preset-amount">Custom</span>
                      <span className="donate-preset-label">Your Choice ✏️</span>
                      <span className="donate-preset-desc">
                        Specify any amount
                      </span>
                    </div>
                  </div>

                  {amountType === "custom" && (
                    <div className="custom-amount-container">
                      <span className="custom-amount-prefix">
                        {currencySymbol}
                      </span>
                      <input
                        type="number"
                        min="1"
                        placeholder="Enter Custom Amount"
                        className="custom-amount-input"
                        value={customAmount}
                        onChange={(e) => setCustomAmount(e.target.value)}
                        required
                      />
                    </div>
                  )}
                </div>

                {/* Step 3: Backer Profile Info */}
                <div className="donate-step-block">
                  <div className="donate-section-title">
                    <span className="donate-step-num">3</span>
                    <User size={16} style={{ color: "var(--python-color)" }} />
                    <span>Backer Profile Info</span>
                  </div>
                  <div className="form-grid">
                    <div className="form-group">
                      <label className="form-label" htmlFor="donorName">
                        Name
                      </label>
                      <input
                        type="text"
                        id="donorName"
                        placeholder="e.g. John Doe"
                        className="form-input"
                        value={donorName}
                        onChange={(e) => setDonorName(e.target.value)}
                        disabled={isAnonymous}
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label" htmlFor="donorEmail">
                        Email (Private)
                      </label>
                      <input
                        type="email"
                        id="donorEmail"
                        placeholder="e.g. email@provider.com"
                        className="form-input"
                        value={donorEmail}
                        onChange={(e) => setDonorEmail(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="form-group" style={{ marginBottom: "1rem" }}>
                    <label className="form-label" htmlFor="donorMessage">
                      Encouragement Message (Optional)
                    </label>
                    <textarea
                      id="donorMessage"
                      placeholder="Share how Tools CLI has helped you, or say something nice!"
                      className="form-textarea"
                      value={donorMessage}
                      onChange={(e) => setDonorMessage(e.target.value)}
                      maxLength={250}
                    />
                  </div>

                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      className="checkbox-input"
                      checked={isAnonymous}
                      onChange={(e) => {
                        setIsAnonymous(e.target.checked);
                        if (e.target.checked) setDonorName("Anonymous Sponsor");
                        else setDonorName("");
                      }}
                    />
                    <span>
                      Donate anonymously (Hide name from Sponsors Wall)
                    </span>
                  </label>
                </div>

                {/* Step 4: Payment Gateway */}
                <div className="donate-step-block" style={{ marginBottom: 0 }}>
                  <div className="donate-section-title">
                    <span className="donate-step-num">4</span>
                    <CreditCard
                      size={16}
                      style={{ color: "var(--utils-color)" }}
                    />
                    <span>Select Payment Gateway</span>
                  </div>
                  <div className="payment-grid">
                    {PAYMENT_METHODS.map((method) => (
                      <div
                        key={method.id}
                        className={`payment-card ${paymentMethod === method.id ? "active" : ""}`}
                        onClick={() => setPaymentMethod(method.id)}
                      >
                        <div
                          style={{
                            color:
                              paymentMethod === method.id
                                ? "var(--ollama-color)"
                                : "var(--text-secondary)",
                          }}
                        >
                          {method.icon}
                        </div>
                        <span className="payment-card-name">{method.name}</span>
                      </div>
                    ))}
                  </div>

                  {paymentMethod === "card" && (
                    <CardPaymentForm
                      cardNumber={cardNumber}
                      cardName={cardName}
                      cardExpiry={cardExpiry}
                      cardCvv={cardCvv}
                      isFlipped={isFlipped}
                      setIsFlipped={setIsFlipped}
                      handleCardNumberChange={handleCardNumberChange}
                      handleCardNameChange={handleCardNameChange}
                      handleExpiryChange={handleExpiryChange}
                      handleCvvChange={handleCvvChange}
                      paymentMethod={paymentMethod}
                    />
                  )}

                  {paymentMethod === "upi" && (
                    <UpiPaymentForm
                      activeAmount={activeAmount}
                      inrAmount={inrAmount}
                      qrCodeUrl={qrCodeUrl}
                      copiedAddress={copiedAddress}
                      upiStatus={upiStatus}
                      handleCopyWallet={handleCopyWallet}
                      handleUpiPayClick={handleUpiPayClick}
                    />
                  )}

                  {paymentMethod === "paypal" && (
                    <div className="crypto-info-box paypal-info-box">
                      <div className="paypal-info-title">
                        <DollarSign
                          size={18}
                          style={{ color: "var(--python-color)" }}
                        />
                        <span>PayPal Express Checkout</span>
                      </div>
                      <p className="paypal-info-desc">
                        You will proceed with a simulated PayPal checkout for{" "}
                        <strong>
                          {currencySymbol}
                          {activeAmount}
                        </strong>{" "}
                        ({sponsorType === "monthly" ? "monthly" : "one-time"}).
                        Click the Donate button to generate your backer
                        certificate.
                      </p>
                    </div>
                  )}
                </div>

                {/* Mobile / Inline Submit Actions */}
                <div className="donate-form-actions">
                  <button
                    type="button"
                    onClick={onClose}
                    className="donate-btn-secondary"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="donate-btn-primary"
                    disabled={activeAmount <= 0}
                  >
                    <Heart size={16} fill="currentColor" />
                    <span>
                      Donate {currencySymbol}
                      {activeAmount}
                    </span>
                  </button>
                </div>
              </div>

              {/* Right Column: Sticky Live Summary */}
              <aside className="donate-summary-sidebar">
                <div className="donate-summary-card">
                  <div className="summary-card-header">
                    <span>Contribution Summary</span>
                    <span className="summary-tier-pill">
                      {sponsorType === "monthly" ? "Monthly" : "One-time"}
                    </span>
                  </div>

                  <div className="summary-amount-display">
                    <span className="summary-amount-main">
                      {currencySymbol}
                      {activeAmount}
                    </span>
                    <span className="summary-amount-sub">
                      {IS_INDIA
                        ? `≈ $${activeUsdAmount.toFixed(2)} USD equivalent`
                        : `≈ ₹${inrAmount} INR equivalent`}
                    </span>
                  </div>

                  <div className="summary-details-list">
                    <div className="summary-detail-row">
                      <span>Selected Tier</span>
                      <strong>{activeTier.label}</strong>
                    </div>
                    <div className="summary-detail-row">
                      <span>Payment Method</span>
                      <strong>{activePaymentLabel}</strong>
                    </div>
                    <div className="summary-detail-row">
                      <span>Visibility</span>
                      <strong>
                        {isAnonymous
                          ? "Anonymous"
                          : donorName.trim() || "Public Backer"}
                      </strong>
                    </div>
                  </div>

                  <div className="summary-perks-box">
                    <span className="summary-perks-title">
                      Included with your support
                    </span>
                    <ul className="summary-perks-list">
                      <li>
                        <CheckCircle2 size={14} />
                        <span>{activeTier.desc}</span>
                      </li>
                      <li>
                        <CheckCircle2 size={14} />
                        <span>Official cryptographic backer certificate</span>
                      </li>
                      <li>
                        <CheckCircle2 size={14} />
                        <span>Direct support for new CLI tools</span>
                      </li>
                    </ul>
                  </div>

                  <button
                    type="submit"
                    form="donate-form"
                    className="donate-btn-primary donate-summary-cta"
                    disabled={activeAmount <= 0}
                  >
                    <Heart size={16} fill="currentColor" />
                    <span>
                      Complete {currencySymbol}
                      {activeAmount} Support
                    </span>
                  </button>

                  <p className="summary-security-note">
                    <ShieldCheck size={13} />
                    <span>
                      Interactive demo flow — UPI opens real intent on mobile.
                    </span>
                  </p>
                </div>
              </aside>
            </form>

            {/* Wall of Sponsors */}
            <SponsorWall sponsors={MOCK_SPONSORS} />
          </>
        ) : isSimulating ? (
          <div className="donate-container donate-centered-stage">
            <PaymentSimulator logs={simulationLogs} />
          </div>
        ) : (
          <div className="donate-container donate-centered-stage">
            <BackerCertificate
              donorName={donorName}
              activeAmount={activeAmount}
              activeUsdAmount={activeUsdAmount}
              currencySymbol={currencySymbol}
              onClose={onClose}
              onDownload={triggerMockCertificateDownload}
            />
          </div>
        )}
      </div>
    </div>
  );
}
