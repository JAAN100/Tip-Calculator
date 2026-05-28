# Bill Splitter Calculator

A fast, lightweight bill-splitting calculator with support for multiple currencies, custom tips, and smooth animations. No dependencies, no build step—just open and calculate.

## Quick Start

### Run Locally

**Option 1: Direct Open**
```bash
# Just open the file in your browser
open index.html
# or on Windows
start index.html
```

**Option 2: Local Server (Python)**
```bash
# Python 3
python -m http.server 8000

# Then visit: http://localhost:8000
```

**Option 3: Local Server (Node.js)**
```bash
# Install http-server (one-time)
npm install -g http-server

# Run
http-server

# Then visit: http://localhost:8080
```

### Deploy to GitHub Pages

1. **Create a GitHub repository:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit: bill splitter calculator"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/bill-splitter.git
   git push -u origin main
   ```

2. **Enable GitHub Pages:**
   - Go to repository → Settings → Pages
   - Source: Select `main` branch
   - Save

3. **Access your app:**
   ```
   https://YOUR_USERNAME.github.io/bill-splitter/
   ```

## Features

- **Multi-Currency Support:** USD, EUR, GBP, JPY, CAD, AUD, CHF, INR, MXN, BRL, PKR
- **Flexible Tipping:** Preset options (10%, 15%, 20%) or custom percentage
- **Split Between People:** Calculates per-person amount instantly
- **Smooth Animations:** Results fade in with cascading delays for polish
- **Input Validation:** Real-time feedback on amount and participant count
- **Responsive Design:** Works perfectly on phones (360px) and desktops (1440px+)
- **Zero Dependencies:** Pure HTML, CSS, and JavaScript—no build tools needed

## How It Works

1. Enter the **bill amount** and select **currency**
2. Choose a **tip percentage** or enter a custom amount
3. Enter the **number of people** splitting the bill
4. View the breakdown:
   - Tip per person
   - Total per person
   - Complete bill details

The app uses **round-to-nearest** rounding for all amounts (matching how Venmo, PayPal, and banks handle cents).

## Tech Stack

- **HTML5** — Semantic markup
- **CSS3** — Flexbox, Grid, CSS animations, media queries
- **JavaScript ES6** — Form validation, calculations, DOM manipulation

**No external libraries.** Single 600-line HTML file.

## Responsive

| Screen Size | Behavior |
|---|---|
| **360px (Mobile)** | Single-column form, full-width inputs, touch-friendly buttons |
| **480px+ (Tablet)** | Two-column input grid, maintains readability |
| **1440px+ (Desktop)** | Centered 400px container, comfortable spacing |

## Accessibility

- **Keyboard Navigation:** Tab through all fields, focus states visible
- **Color Contrast:** WCAG AA compliant text colors
- **Form Labels:** All inputs properly labeled
- **Focus Indicators:** Custom purple glow on focused elements

## Rounding Policy

When splitting results in fractional cents (e.g., $33.333...), amounts are **rounded to the nearest cent** using JavaScript's `.toFixed(2)`. This is the industry standard used by all digital payment systems—simple, transparent, and fair over time.

**Example:**
- Bill: $100
- People: 3
- Each pays: $33.33
- Total: $99.99 (1¢ absorbed)

## Live Demo

**Deployed on GitHub Pages:**
```
https://YOUR_USERNAME.github.io/bill-splitter/
```
(Replace `YOUR_USERNAME` with your GitHub username after deploying)

## License

Open source. Use, modify, and distribute freely.

---

**Questions?** Check [ANSWER.md](ANSWER.md) for design decisions, rounding policy, and AI usage breakdown.
