# PROMPT 02 — LASER EXPERTS GERMANY: HTML + CSS + JAVASCRIPT + SECURITY

## ROLE

Act as a senior frontend engineer, performance engineer, accessibility engineer, web-security engineer, and interaction designer.

Build the approved Laser Experts Germany website as a secure, maintainable static web project.

REFERENCE WEBSITE / ASSET SOURCE:
https://www.laserxprts.com/index.html

TECHNOLOGY REQUIREMENT:
- HTML5
- CSS3
- Vanilla JavaScript
- No React
- No Next.js
- No unnecessary framework
- No heavy dependency stack

Use external libraries only when a clear benefit exists. Prefer native browser APIs and CSS.

The project must remain simple enough for another developer to understand and maintain.

---

# 1. CODE ARCHITECTURE

Use a clean structure such as:

/
  index.html
  services.html
  technology.html
  industries.html
  brands.html
  references.html
  knowledge.html
  about.html
  contact.html

  de/
    ...localized German pages if using path-based localization

  en/
    ...localized English pages if using path-based localization

  assets/
    images/
    logos/
    icons/
    fonts/
    video/

  css/
    variables.css
    base.css
    layout.css
    components.css
    utilities.css
    responsive.css

  js/
    main.js
    navigation.js
    animations.js
    language.js
    consent.js
    forms.js

  data/
    content-de.js / JSON
    content-en.js / JSON

  legal/
    impressum.html
    datenschutz.html
    cookie-richtlinie.html

  robots.txt
  sitemap.xml

Use modules or similarly separated responsibility.

Do not create one massive HTML file or one massive JavaScript file.

---

# 2. NO SECRET IN FRONTEND

Never place:
- API secrets
- private keys
- SMTP passwords
- database credentials
- service tokens
- admin credentials

inside HTML/CSS/JS.

Anything delivered to the browser is public.

If a form requires server-side processing, expose only a public endpoint and keep secrets server-side.

---

# 3. CONTACT FORM SECURITY

The static website may contain the UI for:
- technical enquiry
- quote request
- service request
- general contact

But a static frontend cannot securely process submissions by itself.

Create a clean integration point.

Requirements:
- client-side validation
- server-side validation at the receiving endpoint
- output encoding
- rate limiting at the backend/form provider
- spam protection
- honeypot field
- safe error messages
- no sensitive information in query strings
- no uncontrolled HTML insertion
- no storing form content in localStorage
- no fake success message if the request was not actually submitted

If file uploads are later added:
- restrict file type
- restrict size
- validate server-side
- rename server-side
- store outside public execution paths
- scan where appropriate
- reject dangerous files

---

# 4. JAVASCRIPT SECURITY

Do NOT use:
- eval()
- new Function()
- inline event handlers such as onclick=""
- javascript: URLs
- unsafe dynamic script injection
- user-controlled innerHTML

Prefer:
- addEventListener()
- textContent
- safe DOM APIs
- fixed templates
- strict allowlists

Only use innerHTML if the source is fully trusted and static.

Do not load arbitrary remote JavaScript based on user-controlled input.

---

# 5. CONTENT SECURITY POLICY

Prepare a strict Content Security Policy.

Prefer:
- no inline scripts
- no inline event handlers
- same-origin assets where possible
- explicit allowlists for any required external origin

Example direction (adapt to real deployment):
default-src 'self';
base-uri 'self';
object-src 'none';
frame-ancestors 'none';
form-action 'self' https://APPROVED_FORM_ENDPOINT;
img-src 'self' data: https:;
font-src 'self';
style-src 'self';
script-src 'self';
connect-src 'self' https://APPROVED_ENDPOINTS;

Do not blindly copy this policy. Test the site and explicitly allow only the origins actually required.

If a third-party service is needed, document why it is required.

---

# 6. SECURITY HEADERS

Configure, where supported by the host:

- Content-Security-Policy
- Strict-Transport-Security (only after HTTPS is confirmed across relevant hosts)
- X-Content-Type-Options: nosniff
- Referrer-Policy: strict-origin-when-cross-origin
- Permissions-Policy with only required capabilities
- frame-ancestors in CSP
- suitable cache policies

Do not enable dangerous or unnecessary browser capabilities.

If the deployment uses Apache/LiteSpeed, provide an example .htaccess/header configuration separately.

If deployment uses Nginx, provide Nginx equivalents.

---

# 7. THIRD-PARTY ASSET SECURITY

Minimize third-party dependencies.

Prefer local copies of:
- fonts
- JS libraries
- icon libraries
- critical CSS

If a CDN is used:
- pin an exact version
- use Subresource Integrity where supported
- use explicit crossorigin
- verify the CDN origin
- document why the dependency exists

Do not pull random JavaScript from untrusted CDNs.

---

# 8. COOKIE / CONSENT ARCHITECTURE

Implement a consent system suitable for Germany/EU use.

The production design must distinguish:

ESSENTIAL
- required for the site to operate
- cannot be disabled where truly necessary

OPTIONAL
- analytics
- marketing
- third-party embeds
- personalization
- other non-essential tracking

Do not load optional tracking before valid consent.

Provide clear controls such as:
- Accept all
- Reject optional
- Manage settings

Reject must not be visually hidden.

Do not use pre-checked optional consent.

Do not make the site dependent on marketing cookies.

For third-party video/maps:
- use click-to-load or consent-gated embeds where appropriate.

Do not set non-essential cookies until the appropriate consent is recorded.

The current German TDDDG §25 requires consent for storing or accessing information on an end user's device unless an applicable exception applies. Build to this requirement and verify the current legal situation before launch.

Use a proper consent management solution for production if the site's tracking/third-party stack becomes complex.

---

# 9. PRIVACY BY DESIGN

Collect the minimum personal data necessary.

For contact forms:
- name
- business email
- phone only if genuinely needed
- company only if useful
- request/message

Avoid asking for irrelevant information.

Before launch, verify:
- privacy notice
- legal basis
- recipients/categories
- retention
- third-country transfers
- processor arrangements
- contact information
- rights information

The GDPR requires information to be provided when personal data are collected; ensure the final privacy notice reflects the actual processing.

Important:
If German-site leads are handled by infrastructure in India or another non-EU country, perform a proper third-country transfer assessment and implement the required safeguards. Never hide the transfer.

---

# 10. IMPRESSUM

Provide an Impressum page and link it from the footer.

Populate it only with real legal information supplied by the company.

For business digital services in Germany, DDG §5 includes information obligations such as provider identity/address and contact options.

Never invent:
- GmbH
- Handelsregisternummer
- German office
- Geschäftsführer
- VAT ID
- regulator
- legal representative

The actual legal entity operating the German site must be confirmed.

---

# 11. ACCESSIBILITY

Target strong accessibility with WCAG 2.2 AA as a practical engineering baseline, while separately checking actual German legal applicability.

Requirements:
- semantic HTML
- one meaningful H1 per page
- logical heading order
- labels for inputs
- error association
- keyboard-only operation
- visible focus
- skip link
- accessible menu
- accessible language selector
- accessible modal/dialog
- alt text
- decorative images marked correctly
- strong contrast
- touch targets
- reduced motion support

Use:
@media (prefers-reduced-motion: reduce)

Disable non-essential animations for users who request reduced motion.

---

# 12. PERFORMANCE

The website must feel fast even with visual effects.

Targets:
- minimize JS
- avoid render-blocking resources
- use modern image formats such as WebP/AVIF where supported
- provide intrinsic image width/height
- lazy-load below-the-fold images
- prioritize the hero/LCP asset
- preload only genuinely critical assets
- avoid huge video backgrounds
- compress all media
- minimize layout shifts
- keep animations GPU-friendly
- avoid heavy scroll handlers

Use IntersectionObserver for reveal animations.

Throttle/debounce expensive scroll operations.

Aim for strong Core Web Vitals:
- LCP around 2.5s or better
- INP under 200ms
- CLS under 0.1

Treat these as engineering targets, not guarantees.

---

# 13. ANIMATION SYSTEM

Create a reusable motion system.

Required examples:
- reveal
- fade-up
- image scale
- line draw
- counter
- card hover
- navigation transitions
- before/after slider
- process timeline

Animation code must:
- be modular
- be cancellable
- respect reduced motion
- not block interaction
- not consume excessive CPU

Avoid unnecessary animation loops.

---

# 14. RESPONSIVE DESIGN

Test:
- 320px
- 375px
- 390px
- 430px
- 768px
- 1024px
- 1280px
- 1440px
- 1920px

Check:
- no horizontal overflow
- navigation behavior
- image cropping
- German text wrapping
- button size
- card stacking
- footer behavior
- cookie banner
- form layout
- animation performance

German wording can be longer than English. Design components to handle natural German text expansion.

---

# 15. TYPOGRAPHY

Use a professional, highly readable sans-serif system.

Store fonts locally when licensing allows.

Do not depend on a single font weight that may fail to load.

Use:
- clear display style for major headings
- readable body style
- high-quality number styling
- consistent tracking

Avoid futuristic display fonts for long paragraphs.

---

# 16. SEO-READY HTML

Every page must support:

- unique title
- unique meta description
- canonical
- language
- Open Graph metadata
- Twitter/X metadata if used
- structured data where appropriate
- descriptive headings
- descriptive internal links
- image alt text
- clean URL

Do not use "Home" as the only title.

Do not stuff keywords.

The page's main title should clearly match the primary content.

---

# 17. MULTILINGUAL HTML

Use correct language attributes:

<html lang="de">

and:

<html lang="en">

Implement localized page URLs.

Implement reciprocal hreflang relationships for:
- de-DE
- en

Include each language version plus itself.

Where appropriate, use localized slugs:
German:
/dienstleistungen/
/referenzen/
/kontakt/

English:
 /services/
/references/
/contact/

Do not mix language systems inside the same page.

---

# 18. STRUCTURED DATA

Use JSON-LD where it genuinely describes the page.

Possible types:
- Organization
- LocalBusiness (only if there is a real qualifying local business presence and accurate location data)
- Service
- BreadcrumbList
- Article
- WebSite

Never fabricate:
- review ratings
- awards
- certificates
- addresses
- organization relationships

Validate structured data before deployment.

---

# 19. FILE / FOLDER QUALITY

Keep naming predictable.

Use:
- kebab-case filenames
- descriptive class names
- reusable CSS variables
- no magic-number chaos
- no duplicate CSS rules
- comments where the intent is non-obvious

Avoid:
- style="" everywhere
- deeply nested selectors
- duplicated components
- unused JS
- unused CSS
- giant SVG payloads
- base64-ing huge images

---

# 20. FINAL ENGINEERING OUTPUT

Deliver:

1. complete folder structure
2. HTML pages
3. CSS architecture
4. JavaScript modules
5. language mechanism
6. animation system
7. cookie/consent mechanism
8. accessibility implementation
9. SEO metadata structure
10. structured-data examples
11. security-header configuration
12. deployment notes
13. testing checklist
14. third-party dependency list
15. known limitations
16. production hardening checklist

Before final output, run:
- HTML validation
- CSS sanity check
- JavaScript syntax check
- link check
- image path check
- keyboard test
- mobile test
- accessibility check
- security header review
- cookie-behavior test
- reduced-motion test
- performance test

Do not call the site "secure" or "GDPR compliant" merely because these controls were added. State what was actually implemented and what still requires deployment/legal review.
