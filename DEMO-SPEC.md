# CanPath Bounded Demo Specification

Date: 2026-07-24  
Task: CAN-001  
Status: approved for prototype implementation, not public release

## 1. Purpose

Demonstrate one narrow CanPath journey:

> A fictional newcomer selects a settlement need and location, sees one free fictional community resource, understands why it was shown, and chooses whether to open its details.

The slice proves journey context → transparent rules → bounded referral. It does not prove immigration case management, eligibility, legal guidance, provider integration, booking, data storage or AI.

## 2. Evidence and direction

- **Baseline direction:** CanPath is a connected newcomer intelligence and journey-orchestration platform, not a marketplace-only product.
- **Verified code fact:** the current website is a marketing surface and does not collect personal information or implement authenticated product services.
- **Contextual proposal:** use the fictional resource and deterministic matching rules below for the first prototype.
- **External research:** none. No real program, address, eligibility rule or official-source statement is represented.
- **Unresolved:** first real user segment, official-source ownership, provider verification, legal review, production data model and any Base44 asset reconciliation.

## 3. Primary user and scenario

Fictional user:

- Name: Amina K.
- Status label: “Synthetic newcomer profile”
- Journey stage: “Settle”
- Intended location: “Harbourview, Ontario” — fictional municipality
- Need: “Free settlement orientation”
- Language preference: English

User objective:

> Find a no-cost orientation resource without entering identity, immigration-status, document or contact data.

## 4. In-scope interaction

1. The page presents the fictional profile and a prominent synthetic-data label.
2. The user selects one of two needs:
   - Free settlement orientation
   - Employment preparation
3. The user selects one of two fictional locations:
   - Harbourview
   - North Junction
4. Before matching, the interface states:
   - no information is stored or sent;
   - the demonstration uses fictional data and resources;
   - results are educational navigation, not legal or eligibility advice.
5. The user activates “Show fictional resource.”
6. A deterministic rule displays exactly one result with:
   - fictional organization and program name;
   - “Free” and “Fictional demonstration” labels;
   - service format and fictional location;
   - the factors used;
   - the reason it was shown;
   - an explicit statement that availability and eligibility were not checked.
7. Focus moves to the result heading.
8. “View fictional details” expands local, non-navigating details. It does not book, submit, email or open a real provider.

## 5. Fictional resource catalogue

| Need | Location | Fictional resource | Format | Explanation |
| --- | --- | --- | --- | --- |
| Settlement orientation | Harbourview | Harbourview Welcome Centre — Newcomer Orientation | In person | Matches the selected settlement need and fictional municipality. |
| Settlement orientation | North Junction | North Junction Community Hub — Getting Started Session | Hybrid | Matches the selected settlement need and fictional municipality. |
| Employment preparation | Harbourview | Harbourview Skills Bridge — Job Search Basics | Online | Matches employment preparation; online format is shown without inferring eligibility. |
| Employment preparation | North Junction | North Junction Career Commons — Résumé Workshop | In person | Matches employment preparation and the fictional municipality. |

All names, places, schedules, descriptions and contact details must remain visibly fictional.

## 6. Matching rules

The prototype is a four-row lookup:

```text
selected need + selected location -> one fictional resource
```

Rules:

- no scoring, ranking, personalization model or AI;
- no hidden commercial preference;
- no demographic, nationality, immigration-status or protected-trait input;
- no assertion of eligibility, capacity, availability, endorsement or outcome;
- the explanation repeats the two selected factors;
- changing either selection clears the prior result.

## 7. Consent, privacy and data boundary

No consent checkbox is required because the slice collects and processes no personal data. The interface must nevertheless provide a pre-action notice:

> This prototype uses only the fictional choices shown here. Nothing is submitted, stored or shared.

Prohibited:

- names, email, phone, address or account creation;
- immigration status, application/case number, legal documents or government identifiers;
- uploads, free text, analytics identifiers, cookies or local/session storage;
- network requests, provider referrals, bookings or lead capture.

If any prohibited capability is later proposed, stop implementation and create a privacy/security decision before coding it.

## 8. Advice and authority boundary

Required copy near the result:

> Fictional educational example only. CanPath does not provide legal advice, determine immigration or program eligibility, or replace official government sources and qualified representatives.

The prototype must not:

- describe a pathway, deadline, legal requirement or likely immigration outcome;
- calculate eligibility, points, status or benefit entitlement;
- call a resource “verified,” “approved,” “official,” “available” or “recommended”;
- imply a relationship with Canada, Ontario, a municipality or a settlement organization;
- use real government or provider logos.

## 9. Accessibility and responsive requirements

- Native `fieldset`, `legend` and radio controls for both choices.
- Submit is a real button and works using keyboard alone.
- Result heading receives focus after submission.
- Expanded details use a button with `aria-expanded` and an associated region.
- Safety, fictional-status and non-advice disclosures are at least normal small-body size with WCAG 2.2 AA contrast.
- No horizontal overflow at 360, 768, 1024 or 1440 CSS pixels.
- Reduced-motion preferences are respected.

## 10. Implementation boundaries

Preferred structure:

- keep the marketing page server-rendered;
- isolate the demo in one client component;
- keep catalogue and matching logic local and deterministic;
- use no database, API route, authentication, storage or third-party SDK;
- use existing CanPath design tokens and no new remote asset.

No deployment is authorized by this specification.

## 11. Acceptance tests

Automated contract tests must verify:

1. all four input combinations map to the expected fictional resource;
2. every resource and municipality is labelled fictional;
3. the “Free” label appears without a commercial or availability claim;
4. non-advice and official-source boundaries are present;
5. no `fetch`, XMLHttpRequest, WebSocket, storage API, form action or external provider URL exists;
6. no prohibited identity, immigration-status, document or contact field exists;
7. changing a choice clears an existing result;
8. result focus behavior is implemented;
9. no live AI, provider verification, booking or government partnership is claimed.

Manual review must verify:

- keyboard sequence and focus;
- semantic controls and announcement behavior;
- disclosure contrast and 200% zoom;
- reflow at the four target widths;
- that every visible profile/resource fact is synthetic.

## 12. Exit and release gates

Prototype implementation may begin when this specification is recorded in the task ledger.

Before any public or data-bearing release:

- owner confirms the first real user segment and desired pilot outcome;
- Canadian immigration/legal counsel reviews public scope language;
- official-source ownership and update cadence are assigned;
- real providers have verification, capacity, geography, eligibility and disclosure rules;
- privacy, security, accessibility and release reviews are complete;
- every claim and destination is verified.
