import fs from 'fs';

const cssPath = 'src/css/style.css';
let css = fs.readFileSync(cssPath, 'utf8');

// 1. Make the section titles use a text gradient
css = css.replace(
  /\.section-title \{([\s\S]*?)\}/,
  `.section-title {$1
  background: linear-gradient(135deg, var(--dark-brand) 0%, var(--primary) 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}`
);

// 2. Adjust font weights
css = css.replace(/font-weight: 500;/g, 'font-weight: 400;'); // make descriptions slightly lighter
css = css.replace(/\.features__card-desc \{([\s\S]*?)font-size: \.9rem;/g, '.features__card-desc {$1font-size: .95rem; font-weight: 300;');
css = css.replace(/\.hiw__step-desc \{([\s\S]*?)font-size: \.93rem;/g, '.hiw__step-desc {$1font-size: .98rem; font-weight: 300;');
css = css.replace(/\.benefits__desc \{([\s\S]*?)font-size: \.88rem;/g, '.benefits__desc {$1font-size: .95rem; font-weight: 300;');

// 3. Make backgrounds less flat
// Features background
css = css.replace(
  /\.features \{\s*background: var\(--surface-main\);\s*padding: 7rem 2rem;\s*\}/,
  `.features {
  background: radial-gradient(circle at top right, rgba(56, 189, 248, 0.05) 0%, var(--surface-main) 60%);
  padding: 7rem 2rem;
}`
);

// How It Works background
css = css.replace(
  /\.hiw \{\s*background: var\(--surface-main\);\s*padding: 7rem 2rem;\s*\}/,
  `.hiw {
  background: linear-gradient(180deg, var(--surface-main) 0%, var(--surface-secondary) 100%);
  padding: 7rem 2rem;
}`
);

// Showcase background
css = css.replace(
  /\.showcase \{\s*background: var\(--surface-main\);\s*padding: 7rem 2rem;\s*overflow: hidden;\s*\}/,
  `.showcase {
  background: radial-gradient(ellipse at bottom left, rgba(37, 99, 235, 0.08) 0%, var(--surface-main) 70%);
  padding: 7rem 2rem;
  overflow: hidden;
}`
);

// Stats background
css = css.replace(
  /\.stats \{\s*background: var\(--white\);\s*padding: 4rem 2rem;\s*border-bottom: 1px solid var\(--surface-secondary\);\s*\}/,
  `.stats {
  background: linear-gradient(180deg, var(--surface-secondary) 0%, var(--surface-main) 100%);
  padding: 4rem 2rem;
  border-bottom: 1px solid rgba(0,0,0,0.03);
}`
);

// 4. Enhance cards (Features)
css = css.replace(
  /\.features__card \{([\s\S]*?)border: 1px solid var\(--surface-secondary\);([\s\S]*?)\}/,
  `.features__card {$1border: 1px solid rgba(0,0,0,0.04);
  box-shadow: 0 4px 20px rgba(0,0,0,0.02);
  background: linear-gradient(145deg, #ffffff 0%, #f8fafc 100%);$2}`
);

// 5. Enhance CTA Banner (make it pop more)
css = css.replace(
  /\.cta-banner \{\s*background: var\(--accent-success\);\s*padding: 7rem 2rem;\s*text-align: center;\s*\}/,
  `.cta-banner {
  background: linear-gradient(135deg, var(--accent-success) 0%, #0ea5e9 100%);
  padding: 7rem 2rem;
  text-align: center;
  position: relative;
  overflow: hidden;
}`
);
// Add a glow to the CTA
css += `
.cta-banner::before {
  content: '';
  position: absolute;
  top: -50%; left: -10%;
  width: 50%; height: 200%;
  background: rgba(255,255,255,0.1);
  transform: rotate(30deg);
  pointer-events: none;
}
`;

fs.writeFileSync(cssPath, css, 'utf8');
console.log("Enhanced CSS to make it less flat!");
