import Image from "next/image";
import ResourceDemo from "./resource-demo";

const journeySteps = [
  { number: "01", title: "Prepare", text: "Explore how official pathways, requirements and possible next actions could be organized." },
  { number: "02", title: "Organize", text: "Bring requirements, records and timelines into one clear view." },
  { number: "03", title: "Apply", text: "Envision a future view of application stages and user-entered reminders." },
  { number: "04", title: "Arrive", text: "Move from approval to a practical arrival plan for Canada." },
  { number: "05", title: "Settle", text: "Connect to housing, banking, healthcare and essential services." },
  { number: "06", title: "Work", text: "Navigate employment, credential pathways and local opportunity." },
  { number: "07", title: "Belong", text: "Find community, education, events and trusted local support." },
  { number: "08", title: "Grow", text: "Build a long-term Canadian life with continuing guidance." },
];

const capabilities = [
  { tag: "Guidance concept", title: "Bounded guidance", text: "A future source-aware experience could explain general information in plain language without replacing official sources." },
  { tag: "Progress concept", title: "Journey tracker", text: "A proposed view could organize user-entered milestones, tasks and important dates." },
  { tag: "Document concept", title: "Document organization", text: "Future private infrastructure would require reviewed storage, permissions, retention and security controls." },
  { tag: "Settlement concept", title: "Transparent routing", text: "A future service could explain why fictional or verified resources match user-selected needs." },
  { tag: "Opportunity concept", title: "Employment pathways", text: "Future tools could organize official credential and employment resources without promising outcomes." },
  { tag: "Community concept", title: "Local connection", text: "A future catalogue could surface reviewed events, education and community resources." },
];

const partnerGroups = [
  ["Government & agencies", "A potential delivery concept for authoritative programs and information; no affiliation or integration is represented."],
  ["Immigration professionals", "A proposed journey layer that would preserve qualified legal and advisory expertise."],
  ["Employers & educators", "A potential connection to reviewed credential, training and opportunity resources."],
  ["Banks & insurers", "A future category requiring eligibility, consent and commercial-disclosure controls."],
  ["Telecom & retail", "A future category requiring verified offers, pricing transparency and promotional labels."],
  ["Community providers", "A proposed catalogue requiring provider verification, geography and capacity controls."],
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
            <p className="eyebrow">Newcomer journey product prototype</p>
            <h1>One intelligent path from arrival to belonging.</h1>
            <p className="heroText">CanPath explores how immigration progress, documents, settlement resources and opportunity could connect in one clearer journey.</p>
            <div className="buttonRow">
              <a className="button buttonPrimary" href="#journey">Explore the journey</a>
              <a className="button buttonOutline" href="#partners">See the future ecosystem</a>
            </div>
            <p className="microTrust"><span>●</span> Synthetic prototype · no live case, document, AI or provider services</p>
          </div>
          <div className="heroVisual" aria-label="A newcomer family beginning their journey in Canada">
            <Image src="/canpath-hero-family.jpg" alt="A family walking together through a modern Canadian city" fill sizes="(max-width: 820px) 100vw, 54vw" priority unoptimized />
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
          <div><strong>8</strong><span>Proposed journey model</span></div>
          <div><strong className="symbol">✦</strong><span>Bounded guidance concept</span></div>
          <div><strong className="symbol">◎</strong><span>Fictional resource demo</span></div>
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
            <p>CanPath is exploring a coordinating layer that could organize a journey and explain possible next steps while preserving official and professional authority.</p>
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
            <p>This eight-step model illustrates a possible future journey. It is not an active case-management or eligibility service.</p>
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
            <h2>A concept for source-aware, bounded guidance.</h2>
            <p>This simulated dashboard illustrates a future experience. No live AI, saved profile, case tracking, document upload or deadline service is running.</p>
            <ul className="checkList">
              <li>Proposed plain-language explanations</li>
              <li>Possible user-controlled task priorities</li>
              <li>Future document and reminder concepts</li>
              <li>Transparent fictional resource matching</li>
            </ul>
            <a className="textLink lightLink" href="#trust">See our responsible AI principles <Arrow /></a>
          </div>
          <div className="dashboardMock" aria-label="Non-functional simulated CanPath dashboard">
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
              <div className="aiBubble"><span>✦</span><small>Simulated guidance concept</small><p>A future source-aware service could help organize user-entered tasks.</p><b>Non-interactive concept</b></div>
            </div>
          </div>
        </div>
      </section>

      <ResourceDemo />

      <section className="section capabilitySection">
        <div className="shell">
          <div className="sectionHeading">
            <p className="kicker">Proposed platform areas</p>
            <h2>Concepts for the journey between immigration and belonging.</h2>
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
            <h2>A proposed ecosystem requiring verified relationships.</h2>
            <p>These categories illustrate future possibilities. CanPath has no government affiliation, provider network or institutional integration represented by this prototype.</p>
          </div>
          <div className="partnerGrid">
            {partnerGroups.map(([title, text], index) => (
              <article key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{text}</p><a href="#trust" aria-label={`Review prototype boundaries for ${title}`}>Review boundaries <Arrow /></a></article>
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
            <p className="kicker">Illustrative public-interest concept</p>
            <h2>Exploring a clearer bridge between programs and people.</h2>
            <p>This is a forward-looking design concept, not a government service, pilot, integration or endorsement.</p>
            <div className="metricList">
              <div><strong>Clearer access</strong><span>Bring programs and requirements into a guided experience.</span></div>
              <div><strong>Earlier signals</strong><span>Understand journey bottlenecks through privacy-conscious insights.</span></div>
              <div><strong>Connected outcomes</strong><span>Link settlement, employment and community support around user needs.</span></div>
            </div>
            <a className="button buttonPrimary" href="#trust">Review the prototype boundaries</a>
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
            <h2>A portfolio concept for a more connected path forward.</h2>
            <p>CanPath is an Alula portfolio prototype exploring how complex newcomer journeys could become clearer and more connected.</p>
          </div>
          <div className="leadership">
            <p className="leadershipLabel">Proposed internal project roles · owner confirmation required</p>
            <div><span>CK</span><p><strong>Chris Koslowski</strong><small>Proposed project lead</small></p></div>
            <div><span>LF</span><p><strong>Lina Franco</strong><small>Proposed operations role</small></p></div>
            <div><span>AR</span><p><strong>Ayush Ranjan</strong><small>Proposed finance role</small></p></div>
            <div><span>SS</span><p><strong>Saksham Sharma</strong><small>Proposed technology role</small></p></div>
          </div>
        </div>
      </section>

      <section className="ctaSection" id="contact">
        <div className="shell ctaInner">
          <div><p className="kicker light">Prototype review</p><h2>Help test the concept responsibly.</h2><p>No lead form, monitored mailbox, pilot or partnership workflow is connected to this prototype.</p></div>
          <div className="buttonRow"><a className="button buttonCoral" href="#fictional-referral">Try the fictional match</a><a className="button buttonGhost" href="#trust">Review boundaries</a></div>
        </div>
      </section>

      <footer>
        <div className="shell footerTop"><BrandMark /><p>One intelligent path from arrival to belonging.</p><nav aria-label="Footer navigation"><a href="#platform">Platform</a><a href="#partners">Partners</a><a href="#trust">Responsible AI</a><a href="#contact">Contact</a></nav></div>
        <div className="shell footerBottom"><span>© {new Date().getFullYear()} CanPath prototype. Part of the Alula portfolio.</span><span>Prototype policies are not yet published. No personal data is requested.</span></div>
      </footer>
    </main>
  );
}
