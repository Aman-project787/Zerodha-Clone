
import "./DematAccount.css";

const investments = [
  {
    icon: "📈",
    title: "Stocks",
    description: "Invest in all exchange-listed securities",
  },
  {
    icon: "📊",
    title: "Mutual Funds",
    description: "Invest in commission-free direct mutual funds",
  },
  {
    icon: "🏦",
    title: "IPO",
    description: "Apply to the latest IPOs instantly via UPI",
  },
  {
    icon: "📉",
    title: "Futures & Options",
    description:
      "Hedge and mitigate market risk through simplified F&O trading",
  },
];

const steps = [
  {
    number: "01",
    title: "Enter the requested details",
  },
  {
    number: "02",
    title: "Complete e-sign & verification",
  },
  {
    number: "03",
    title: "Start investing!",
  },
];

const benefits = [
  {
    icon: "₹",
    title: "Unbeatable pricing",
    description:
      "Zero charges for equity & mutual fund investments. Flat ₹20 fees for intraday and F&O trades.",
  },
  {
    icon: "✦",
    title: "Best investing experience",
    description:
      "Simple and intuitive trading platform with an easy-to-understand user interface.",
  },
  {
    icon: "✓",
    title: "No spam or gimmicks",
    description:
      'Committed to transparency — no gimmicks, spam, "gamification", or intrusive push notifications.',
  },
  {
    icon: "◎",
    title: "The Zerodha universe",
    description:
      "More than just an app — gain free access to the entire ecosystem of our partner products.",
  },
];

function DematAccount() {
  return (
    <main className="demat-page">

      {/* Transfer Holdings Section */}
      <section className="demat-transfer">
        <div className="demat-container">
          <div className="transfer-content">
            <span className="demat-badge">
              Already have a demat account?
            </span>

            <h2>
              Move your holdings to{" "}
              <span>Zerodha</span>
            </h2>

            <p>
              Move your holdings to Zerodha and we'll cover
              your transfer costs, up to ₹500.
            </p>

            <a
              href="https://support.zerodha.com/category/your-zerodha-account/transfer-of-shares-and-conversion-of-shares/transfer-securities/articles/refund-of-transfer-charges"
              target="_blank"
              rel="noopener noreferrer"
              className="demat-text-link"
            >
              Learn more <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </section>

      {/* Investment Options */}
      <section className="demat-section investments-section">
        <div className="demat-container">

          <div className="demat-section-heading">
            <span className="demat-eyebrow">
              INVESTMENT OPTIONS
            </span>

            <h2>
              Investment options with a{" "}
              <span>Zerodha demat account</span>
            </h2>

            <p>
              Explore different ways to invest and grow
              your portfolio.
            </p>
          </div>

          <div className="investment-grid">
            {investments.map((item) => (
              <article
                className="investment-card"
                key={item.title}
              >
                <div className="investment-icon">
                  {item.icon}
                </div>

                <h3>{item.title}</h3>

                <p>{item.description}</p>
              </article>
            ))}
          </div>
          

          <div className="demat-center">
            <a
              href="https://zerodha.com/investments/"
              target="_blank"
              rel="noopener noreferrer"
              className="demat-primary-btn"
            >
              Explore Investments
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </section>

      {/* Account Opening Steps */}
      <section className="demat-section steps-section">
        <div className="demat-container">

          <div className="demat-section-heading">
            <span className="demat-eyebrow">
              GET STARTED
            </span>

            <h2>
              Steps to open a demat account{" "}
              <span>with Zerodha</span>
            </h2>

            <p>
              Start your investing journey in three
              simple steps.
            </p>
          </div>
        

          <div className="steps-grid">
            {steps.map((step) => (
              <article
                className="step-card"
                key={step.number}
              >
                <div className="step-number">
                  {step.number}
                </div>

                <h3>{step.title}</h3>
              </article>
            ))}
          </div>
        </div>
        <div class="contains-inline text-center mt-3">
            <ol class="stepper sm:stepper-horizontal">
              <li class="stepper-item active">Create account</li>
              <li class="stepper-item active">Confirm email</li>
              <li class="stepper-item active">Finish</li>
            </ol>
          </div>
      </section>

      {/* Benefits Section */}
      <section className="demat-section benefits-section">
        <div className="demat-container">

          <div className="demat-section-heading">
            <span className="demat-eyebrow">
              WHY ZERODHA
            </span>

            <h2>
              Benefits of opening a{" "}
              <span>Zerodha demat account</span>
            </h2>

            <p>
              Everything you need for a simple
              investing experience.
            </p>
          </div>

          <div className="benefits-grid">
            {benefits.map((benefit) => (
              <article
                className="benefit-card"
                key={benefit.title}
              >
                <div className="benefit-icon">
                  {benefit.icon}
                </div>

                <div className="benefit-content">
                  <h3>{benefit.title}</h3>
                  <p>{benefit.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

    </main>
  );
}

export default DematAccount;