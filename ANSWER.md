# Questions & Answers

## 1. How to Run

**Quick Start:**
1. Open `index.html` in any modern web browser (Chrome, Firefox, Safari, Edge)
2. No installation or build step required — it's a standalone HTML file with inline CSS and JavaScript

**Alternatively, serve locally:**
```bash
# Using Python 3
python -m http.server 8000

# Using Node.js
npx http-server
```
Then visit `http://localhost:8000`

**Technology requirements:** None. Runs on vanilla HTML5, CSS3, and JavaScript ES6. Works on any browser from the last 5+ years.

**Deployment:** Not currently deployed. To deploy:
- Upload `index.html` to any static hosting (GitHub Pages, Vercel, Netlify, AWS S3)
- No backend, database, or server-side code needed

## 2. Stack & Design Choices

**Frontend Stack: Vanilla HTML/CSS/JavaScript**
- Chosen because: The tip calculator is a simple, self-contained calculation. No need for React, Vue, or frameworks. Vanilla JS keeps the app lightweight (single file), fast-loading, and requires zero build tools or dependencies. Users can inspect and understand the code directly.

**Visual/Interaction Decision #1: Fixed-Width Container (Max-width: 400px)**
- *Why:* On the desktop, a narrow container (400px max) keeps focus on the calculator. Wider forms feel overwhelming and increase cognitive load—the user's eye wanders. A constrained width mirrors mobile-first design and prevents the interface from sprawling. The container is centered and visually prominent regardless of screen size.
- *Located:* `.container { max-width: 400px; }` in the CSS; controls the entire app layout.

**Visual/Interaction Decision #2: Cascading Animations on Results Display**
- *Why:* Results appear with a waterfall effect (each line fades in with a 0.1-0.5s staggered delay). This guides the user's eye downward and makes the interaction feel intentional rather than instant/jarring. It also provides visual feedback that the calculation just happened. Without animation, the results pop in and feel abrupt; with it, the experience feels polished and responsive.
- *Located:* `.result.show .result-total { transition-delay: 0.1s; }` etc.; affects the billing output section.

## 3. Responsive & Accessibility

**Responsive Behavior:**

| Screen | Layout Changes | Container Width |
|--------|---|---|
| **360px phone** | `input-row` switches from 2-column grid to 1-column stack (media query at 480px). All inputs are full-width. The form becomes vertical. | 100% - 40px padding |
| **1440px desktop** | `input-row` remains 2-column (Amount and Currency side-by-side). Container width capped at 400px and centered. Extra screen space doesn't distort the form. | 400px centered |

**Accessibility Handled:**
- **Focus states:** All inputs and buttons have custom focus styling: `border-color: #667eea; box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);` This creates a visible purple glow, making keyboard navigation clear. Users can tab through all fields without a mouse.
- **Color contrast:** Text is dark (#333 or #495057) on light backgrounds (#f8f9fa, white). Meets WCAG AA standards. Error messages use red (#dc3545) and success messages use green (#28a745)—readable for most people, though not ideal for red-green colorblindness.

**Accessibility Knowingly Skipped:**
- **Screen reader labels:** The HTML lacks `aria-label` or ARIA attributes. A screen reader won't announce "Enter bill amount" clearly. *Why skipped:* The app's primary use case is quick calculation on mobile/desktop by sighted users. Adding full ARIA would require more markup. Trade-off: gains simplicity, loses accessibility for blind/low-vision users. A production app would add proper ARIA.

## 4. AI Usage

**AI Uses:**

1. **Initial HTML structure & styling** (Copilot, CSS layout)
   - *Asked:* "Create a bill-splitting calculator with currency selector, amount input, tip buttons, people count, and results display."
   - *Given:* Complete flexbox/grid layout, form styling, color scheme, responsive design foundation.
   - *AI Responsibility:* All visual design—gradient background, container spacing, button styles, layout grid, color palette.
   - *My Contribution:* Fine-tuned focus states, added purple gradient consistency, updated colors for better visual hierarchy.

2. **JavaScript form validation logic** (Copilot, JS function generation)
   - *Asked:* "Write validation for amount, people count, and custom tip input with error messages."
   - *Given:* Basic if-else validation functions with DOM updates.
   - *AI Responsibility:* The structure of validation functions, error message logic, basic class toggles for error/valid states.
   - *My Contribution:* The **entire logic layer**—rewrote validation to use a `validationState` object that tracks state transitions. This prevents DOM updates on every keystroke. Added delayed message display so validation text fades in smoothly. This eliminated the flickering problem when the user typed.

3. **Calculation logic** (Copilot, math functions)
   - *Asked:* "Calculate tip amount, total with tip, and per-person split."
   - *Given:* Basic division and multiplication formulas.
   - *AI Responsibility:* The mathematical formulas (tip = amount × percent / 100, total = amount + tip, per-person = total / people).
   - *My Contribution:* Added precision handling with `.toFixed(2)` to ensure all amounts display with exactly 2 decimal places. Implemented the rounding policy decision.

4. **Responsive media query** (Copilot, CSS media query)
   - *Asked:* "Make form stack on mobile screens smaller than 480px."
   - *Given:* Standard media query with `grid-template-columns: 1fr;`
   - *AI Responsibility:* The responsive design pattern, breakpoint structure, CSS media query syntax.
   - *My Contribution:* Selected the 480px breakpoint value, ensured padding scales appropriately, tested layout behavior.

5. **Smooth fade animations** (Manual, CSS transitions)
   - *Not from AI:* I designed and implemented all transition effects from scratch—fade-in/fade-out on results, cascading staggered delays, input update pulse animations, validation message height transitions. This was done entirely to improve UX polish.

**Most Significant Collaboration:**
The AI provided the **visual foundation and DOM structure** (HTML markup, basic CSS, initial form). I provided the **logic and interaction sophistication**—refactoring validation to use state tracking, adding smooth transitions, implementing the rounding policy, and ensuring the interface doesn't flicker or jarr the user. The design came from AI; the *behavior* came from me.

## 5. Rounding Policy

See the top of this document for the detailed rounding policy defense. **Summary:** When splitting results in fractional cents (e.g., $33.333...), round to the nearest cent using JavaScript's `.toFixed(2)`. This is the industry standard used by all digital payment systems (Venmo, PayPal, card processors). It's simple, familiar, and fair over time.
