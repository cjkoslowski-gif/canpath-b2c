import Image from "next/image";
import ResourceDemo from "./resource-demo";

const journeySteps = [
  { number: "01", title: "Prepare", text: "Understand pathways, eligibility and the next best action." },
  { number: "02", title: "Organize", text: "Bring requirements, records and timelines into one clear view." },
  { number: "03", title: "Apply", text: "Track the application journey without losing sight of deadlines." },
  { number: "04", title: "Arrive", text: "Move from approval to a practical arrival plan for Canada." },
  { number: "05", title: "Settle", text: "Connect to housing, banking, healthcare and essential services." },
  { number: "06", title: "Work", text: "Navigate employment, credential pathways and local opportunity." },
  { number: "07", title: "Belong", text: "Find community, education, events and trusted local support." },
  { number: "08", title: "Grow", text: "Build a long-term Canadian life with continuing guidance." },
];

const capabilities = [
  { tag: "Guidance", title: "CanPath AI", text: "Contextual support based on a newcomer’s stage, goals and journey—presented in plain language." },
  { tag: "Progress", title: "Case tracker", text: "A single view of milestones, completed actions, upcoming tasks and important dates." },
  { tag: "Documents", title: "Document intelligence", text: "Structured checklists, secure organization and reminders for time-sensitive records." },
  { tag: "Settlement", title: "Service routing", text: "Guided connections to relevant providers, programs and resources at the right moment." },
  { tag: "Opportunity", title: "Employment pathways", text: "Tools that help translate experience, understand credentials and connect to employers." },
  { tag: "Community", title: "Local connection", text: "Events, cultural organizations, education and community resources that help belonging begin." },
];

const partnerGroups = [
  ["Government & agencies", "A clearer delivery layer for programs, information and newcomer outcomes."],
  ["Immigration professionals", "A connected client journey that complements qualified legal and advisory expertise."],
  ["Employers & educators", "Earlier connection to talent, credential pathways, training and opportunity."],
  ["Banks & insurers", "Relevant financial services introduced according to real newcomer needs and timing."],
  ["Telecom & retail", "Practical arrival services and offers integrated into the settlement journey."],
  ["Community providers", "Greater visibility and more intelligent routing to trusted local resources."],
];

function BrandMark() {
  return (
    <span className="brand" aria-label="CanPath home">
      <span className="brandIcon" aria-hidden="true"><i /><i /><i /></span>
      <span>CanPath</span>
    </span>
  );
}

function Arrow() {
  return <span aria-hidden="true">↗</span>;
}

export default function Home() {
  return (
    <main>
      <a className="skipLink" href="#main-content">Skip to content</a>

      <header className="siteHeader">
        <div className="shell headerInner">
          <a href="#top" className="brandLink"><BrandMark /></a>
          <nav className="desktopNav" aria-label="Primary navigation">
            <a href="#platform">Platform</a>
            <a href="#newcomers">Newcomers</a>
            <a href="#partners">Partners</a>
            <a href="#government">Government</a>
            <a href="#about">About</a>
          </nav>
          <a className="button buttonCoral headerCta" href="#contact">Get started</a>
          <details className="mobileMenu">
            <summary aria-label="Open navigation">Menu</summary>
            <nav aria-label="Mobile navigation">
              <a href="#platform">Platform</a><a href="#newcomers">Newcomers</a>
              <a href="#partners">Partners</a><a href="#government">Government</a>
              <a href="#about">About</a><a href="#contact">Get started</a>
            </nav>
          </details>
        </div>
      </header>

      <section className="hero" id="top">
        <div className="heroGlow" aria-hidden="true" />
        <div className="shell heroGrid" id="main-content">
          <div className="heroCopy">
            <p className="eyebrow">Canada’s newcomer intelligence infrastructure</p>
            <h1>One intelligent path from arrival to belonging.</h1>
            <p className="heroText">CanPath connects immigration progress, documents, settlement services and opportunity in one trusted journey.</p>
            <div className="buttonRow">
              <a className="button buttonPrimary" href="#journey">Explore the journey</a>
              <a className="button buttonOutline" href="#partners">Partner with CanPath</a>
            </div>
            <p className="microTrust"><span>●</span> Built in Canada for a more connected newcomer experience</p>
          </div>
          <div className="heroVisual" aria-label="A newcomer family beginning their journey in Canada">
            <Image src="/canpath-hero-family.jpg" alt="A family walking together through a modern Canadian city" fill sizes="(max-width: 820px) 100vw, 54vw" priority />
            <div className="journeyLine" aria-hidden="true">
              <span className="node node1">⌂</span><span className="node node2">▤</span>
              <span className="node node3">✦</span><span className="node node4">↗</span>
            </div>
            <div className="heroCard">
              <span className="statusDot" />
              <div><small>Your next step</small><strong>Prepare arrival documents</strong></div>
              <span>3 of 5</span>
            </div>
          </div>
        </div>
        <div className="shell proofStrip" aria-label="CanPath platform highlights">
          <div><strong>8</strong><span>8-step guided journey</span></div>
          <div><strong className="symbol">✦</strong><span>Personalized AI support</span></div>
          <div><strong className="symbol">◎</strong><span>Connected services</span></div>
        </div>
      </section>

      <section className="section problemSection" id="platform">
        <div className="shell splitIntro">
          <div>
            <p className="kicker">The missing connection</p>
            <h2>A newcomer’s journey is one experience. The system around it isn’t.</h2>
          </div>
          <div className="introBody">
            <p>Immigration progress, documents, settlement programs, employment and essential services often live in separate places. Newcomers are left to connect the pieces themselves.</p>
            <p>CanPath becomes the coordinating intelligence layer—organizing the journey, anticipating the next need and routing people toward trusted support.</p>
          </div>
        </div>
        <div className="shell flowRail" aria-label="CanPath connected journey">
          <span>Immigration</span><i>→</i><span>Arrival</span><i>→</i><span>Settlement</span><i>→</i><span>Opportunity</span><i>→</i><span>Belonging</span>
        </div>
      </section>

      <section className="section journeySection" id="journey">
        <div className="shell">
          <div className="sectionHeading centered">
            <p className="kicker">The CanPath journey</p>
            <h2>Eight steps. One continuous path.</h2>
            <p>From first planning to long-term belonging, CanPath keeps the next action visible and the right support within reach.</p>
          </div>
          <div className="journeyGrid">
            {journeySteps.map((step) => (
              <article className="journeyCard" key={step.number}>
                <div className="stepTop"><span>{step.number}</span><i /></div>
                <h3>{step.title}</h3><p>{step.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section intelligenceSection" id="newcomers">
        <div className="shell intelligenceGrid">
          <div className="intelligenceCopy">
            <p className="kicker light">A more useful kind of AI</p>
            <h2>Guidance that understands where you are in the journey.</h2>
            <p>CanPath AI turns complex information into clear next steps. It draws on the user’s stage, saved information and goals to make the experience more relevant—without pretending to replace licensed advice or official sources.</p>
            <ul className="checkList">
              <li>Plain-language explanations</li>
              <li>Personalized task priorities</li>
              <li>Document and deadline reminders</li>
              <li>Context-aware service connections</li>
            </ul>
            <a className="textLink lightLink" href="#trust">See our responsible AI principles <Arrow /></a>
          </div>
          <div className="dashboardMock" aria-label="Example CanPath newcomer dashboard">
            <div className="mockHeader"><BrandMark /><span>Journey overview</span></div>
            <div className="progressCard">
              <div><small>Your Canadian journey</small><strong>Step 4 — Prepare to arrive</strong></div><span>50%</span>
              <i><b /></i>
            </div>
            <div className="mockColumns">
              <div className="nextActions"><small>Next actions</small>
                <p><span>✓</span><b>Review arrival checklist</b></p>
                <p><span>2</span><b>Upload travel records</b></p>
                <p><span>3</span><b>Explore banking options</b></p>
              </div>
              <div className="aiBubble"><span>✦</span><small>CanPath AI</small><p>You have two time-sensitive items this week. I can walk you through them.</p><button type="button">Show me</button></div>
            </div>
          </div>
        </div>
      </section>

      <ResourceDemo />

      <section className="section capabilitySection">
        <div className="shell">
          <div className="sectionHeading">
            <p className="kicker">One connected platform</p>
            <h2>Intelligence for the decisions between immigration and belonging.</h2>
          </div>
          <div className="capabilityGrid">
            {capabilities.map((item, index) => (
              <article className="capabilityCard" key={item.title}>
                <div className="capabilityIcon" aria-hidden="true">{["✦", "◴", "▤", "⌘", "↗", "◎"][index]}</div>
                <span>{item.tag}</span><h3>{item.title}</h3><p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section ecosystemSection" id="partners">
        <div className="shell">
          <div className="sectionHeading centered narrow">
            <p className="kicker">The connected ecosystem</p>
            <h2>Better newcomer outcomes create value across the system.</h2>
            <p>CanPath helps institutions meet people at the moment their services become relevant—within a coordinated, trusted experience.</p>
          </div>
          <div className="partnerGrid">
            {partnerGroups.map(([title, text], index) => (
              <article key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{text}</p><a href="#contact" aria-label={`Discuss a partnership for ${title}`}>Discuss partnership <Arrow /></a></article>
            ))}
          </div>
        </div>
      </section>

      <section className="section governmentSection" id="government">
        <div className="shell governmentGrid">
          <div className="mapVisual" aria-hidden="true">
            <div className="mapBlob"><span /><span /><span /><span /><i /></div>
            <div className="mapLabel"><small>Connected delivery</small><strong>Across the newcomer journey</strong></div>
          </div>
          <div>
            <p className="kicker">Public-interest infrastructure</p>
            <h2>A stronger digital bridge between policy, programs and people.</h2>
            <p>For government and public agencies, CanPath is designed as a configurable delivery and intelligence layer: improving access to information, increasing program visibility and helping reveal where newcomers encounter friction.</p>
            <div className="metricList">
              <div><strong>Clearer access</strong><span>Bring programs and requirements into a guided experience.</span></div>
              <div><strong>Earlier signals</strong><span>Understand journey bottlenecks through privacy-conscious insights.</span></div>
              <div><strong>Connected outcomes</strong><span>Link settlement, employment and community support around user needs.</span></div>
            </div>
            <a className="button buttonPrimary" href="#contact">Explore an institutional pilot</a>
          </div>
        </div>
      </section>

      <section className="section trustSection" id="trust">
        <div className="shell trustGrid">
          <div><p className="kicker">Trust by design</p><h2>Human judgment stays at the centre.</h2></div>
          <div className="trustCards">
            <article><span>01</span><h3>Clear boundaries</h3><p>CanPath provides navigation and educational guidance. It does not provide legal advice or replace qualified immigration professionals.</p></article>
            <article><span>02</span><h3>Privacy-conscious</h3><p>Collect only what creates user value, explain why it is needed and design for meaningful user control.</p></article>
            <article><span>03</span><h3>Source-aware</h3><p>Direct users to official government information and qualified professionals when decisions require authoritative guidance.</p></article>
            <article><span>04</span><h3>Inclusive access</h3><p>Use plain language, accessible interfaces and multilingual-ready architecture to reduce unnecessary barriers.</p></article>
          </div>
        </div>
      </section>

      <section className="section aboutSection" id="about">
        <div className="shell aboutGrid">
          <div>
            <p className="kicker">Built in Canada</p>
            <h2>Infrastructure for a more connected path forward.</h2>
            <p>CanPath is a vertical intelligence platform developed within Alula, a Canadian AI operating company. The mission is simple: make complex human journeys clearer, more connected and more useful.</p>
          </div>
          <div className="leadership">
            <p className="leadershipLabel">Executive leadership</p>
            <div><span>CK</span><p><strong>Chris Koslowski</strong><small>Founder & CEO</small></p></div>
            <div><span>LF</span><p><strong>Lina Franco</strong><small>Chief Operating Officer</small></p></div>
            <div><span>AR</span><p><strong>Ayush Ranjan</strong><small>Chief Financial Officer</small></p></div>
            <div><span>SS</span><p><strong>Saksham Sharma</strong><small>Chief Technology Officer</small></p></div>
          </div>
        </div>
      </section>

      <section className="ctaSection" id="contact">
        <div className="shell ctaInner">
          <div><p className="kicker light">Build the path with us</p><h2>Connect newcomers to what comes next.</h2><p>We’re preparing pilot and partnership conversations with institutions shaping immigration, settlement and opportunity in Canada.</p></div>
          <div className="buttonRow"><a className="button buttonCoral" href="mailto:partnerships@canpath.ca">Start a conversation</a><a className="button buttonGhost" href="mailto:partnerships@canpath.ca?subject=CanPath%20pilot">Discuss a pilot</a></div>
        </div>
      </section>

      <footer>
        <div className="shell footerTop"><BrandMark /><p>One intelligent path from arrival to belonging.</p><nav aria-label="Footer navigation"><a href="#platform">Platform</a><a href="#partners">Partners</a><a href="#trust">Responsible AI</a><a href="#contact">Contact</a></nav></div>
        <div className="shell footerBottom"><span>© {new Date().getFullYear()} CanPath. An Alula company.</span><span>Privacy · Accessibility · Terms</span></div>
      </footer>
    </main>
  );
}
