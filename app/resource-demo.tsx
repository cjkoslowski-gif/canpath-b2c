"use client";

import { useEffect, useRef, useState } from "react";

const resources = {
  "orientation-harbourview": {
    name: "Harbourview Welcome Centre — Newcomer Orientation",
    format: "In person",
    explanation: "Matches the selected settlement need and fictional municipality.",
  },
  "orientation-north-junction": {
    name: "North Junction Community Hub — Getting Started Session",
    format: "Hybrid",
    explanation: "Matches the selected settlement need and fictional municipality.",
  },
  "employment-harbourview": {
    name: "Harbourview Skills Bridge — Job Search Basics",
    format: "Online",
    explanation: "Matches employment preparation; online format is shown without inferring eligibility.",
  },
  "employment-north-junction": {
    name: "North Junction Career Commons — Résumé Workshop",
    format: "In person",
    explanation: "Matches employment preparation and the fictional municipality.",
  },
} as const;

type Need = "orientation" | "employment";
type Location = "harbourview" | "north-junction";

export default function ResourceDemo() {
  const [need, setNeed] = useState<Need>("orientation");
  const [location, setLocation] = useState<Location>("harbourview");
  const [showResult, setShowResult] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const resultHeading = useRef<HTMLHeadingElement>(null);
  const result = resources[`${need}-${location}`];

  useEffect(() => {
    if (showResult) resultHeading.current?.focus();
  }, [showResult]);

  const resetResult = () => {
    setShowResult(false);
    setShowDetails(false);
  };

  return (
    <section className="section referralDemo" id="fictional-referral" aria-labelledby="referral-title">
      <div className="shell">
        <div className="sectionHeading centered narrow">
          <p className="kicker">Interactive product prototype</p>
          <h2 id="referral-title">See one transparent resource match.</h2>
          <p><strong>Synthetic demonstration:</strong> Amina, both municipalities and every resource shown below are fictional.</p>
        </div>

        <div className="referralNotice">
          <strong>No personal information is requested.</strong>
          <span>These selections stay in this browser session and are not sent to an application backend or persisted by this prototype.</span>
        </div>

        <div className="referralWorkspace">
          <article className="syntheticProfile" aria-label="Synthetic newcomer profile">
            <span className="prototypeLabel">Synthetic newcomer profile</span>
            <div className="profileIdentity"><b>AK</b><div><h3>Amina K.</h3><p>Journey stage: Settle</p></div></div>
            <dl>
              <div><dt>Location</dt><dd>Fictional Ontario municipality</dd></div>
              <div><dt>Language</dt><dd>English</dd></div>
              <div><dt>Selection storage</dt><dd>Not persisted</dd></div>
            </dl>
          </article>

          <form className="referralForm" onSubmit={(event) => { event.preventDefault(); setShowResult(true); }}>
            <fieldset>
              <legend>Choose a fictional need</legend>
              <label><input type="radio" name="need" checked={need === "orientation"} onChange={() => { setNeed("orientation"); resetResult(); }} /> Free settlement orientation</label>
              <label><input type="radio" name="need" checked={need === "employment"} onChange={() => { setNeed("employment"); resetResult(); }} /> Employment preparation</label>
            </fieldset>
            <fieldset>
              <legend>Choose a fictional location</legend>
              <label><input type="radio" name="location" checked={location === "harbourview"} onChange={() => { setLocation("harbourview"); resetResult(); }} /> Harbourview</label>
              <label><input type="radio" name="location" checked={location === "north-junction"} onChange={() => { setLocation("north-junction"); resetResult(); }} /> North Junction</label>
            </fieldset>
            <button className="button buttonPrimary" type="submit">Show fictional resource</button>
          </form>
        </div>

        {showResult && (
          <article className="referralResult" aria-live="polite">
            <span className="prototypeLabel">Fictional demonstration</span>
            <h3 ref={resultHeading} tabIndex={-1}>{result.name}</h3>
            <div className="resultTags"><span>Free</span><span>{result.format}</span><span>Availability not checked</span></div>
            <p>{result.explanation}</p>
            <p><strong>Why shown:</strong> the selected need and fictional location matched one row in a fixed four-row catalogue. No scoring, ranking or AI was used.</p>
            <button className="detailsButton" type="button" aria-expanded={showDetails} aria-controls="fictional-resource-details" onClick={() => setShowDetails((value) => !value)}>
              {showDetails ? "Hide fictional details" : "View fictional details"}
            </button>
            {showDetails && <div id="fictional-resource-details" className="fictionalDetails"><strong>Demonstration details only</strong><p>No address, schedule, eligibility, capacity, contact, booking or provider relationship is represented.</p></div>}
            <p className="adviceBoundary">Fictional educational example only. CanPath does not provide legal advice, determine immigration or program eligibility, or replace official government sources and qualified representatives.</p>
          </article>
        )}
      </div>
    </section>
  );
}
