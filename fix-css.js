import fs from 'fs';

const cssPath = 'src/css/style.css';
let css = fs.readFileSync(cssPath, 'utf8');

// The ultimate fix: Just replace all instances of colors with exact hexes based on semantic names.

// Let's ensure text colors are correct.
css = css.replace(/\.problems__item \{([\s\S]*?)color: (.*?);/g, '.problems__item {$1color: #F8FAFC;');
css = css.replace(/\.benefits__desc \{([\s\S]*?)color: (.*?);/g, '.benefits__desc {$1color: rgba(248, 250, 252, 0.8);');
css = css.replace(/\.hero__subtitle \{([\s\S]*?)color: (.*?);/g, '.hero__subtitle {$1color: rgba(255,255,255,0.9);');
css = css.replace(/\.hero__title-accent \{([\s\S]*?)color: (.*?);/g, '.hero__title-accent {$1color: #38BDF8;');
css = css.replace(/\.features__card-title \{([\s\S]*?)color: (.*?);/g, '.features__card-title {$1color: #0F172A;');
css = css.replace(/\.features__card-desc \{([\s\S]*?)color: (.*?);/g, '.features__card-desc {$1color: #64748B;');
css = css.replace(/\.hiw__step-title \{([\s\S]*?)color: (.*?);/g, '.hiw__step-title {$1color: #0F172A;');
css = css.replace(/\.hiw__step-desc \{([\s\S]*?)color: (.*?);/g, '.hiw__step-desc {$1color: #64748B;');

// Fix button contrast
css = css.replace(/\.btn--lime \{([\s\S]*?)color: (.*?);/g, '.btn--lime {$1color: #FFFFFF;');
css = css.replace(/\.btn--lime \{([\s\S]*?)background: (.*?);/g, '.btn--lime {$1background: #10B981;');
css = css.replace(/\.btn--ghost \{([\s\S]*?)color: (.*?);/g, '.btn--ghost {$1color: #FFFFFF;');

// Ensure root variables are correct.
const rootVars = `
:root {
  --primary: #2563EB;
  --dark-brand: #0F172A;
  --accent-tech: #38BDF8;
  --accent-success: #10B981;
  --text-primary: #1E293B;
  --text-secondary: #64748B;
  --surface-main: #FFFFFF;
  --surface-secondary: #F8FAFC;
  --bg-dark: #020617;
  --card-dark: #1E293B;
  
  --font: 'Inter', system-ui, -apple-system, sans-serif;
  --radius-sm: 6px;
  --radius-md: 12px;
  --radius-lg: 20px;
  --radius-pill: 9999px;
  --shadow-card: 0 2px 12px rgba(0,0,0,.08);
  --shadow-lift: 0 8px 30px rgba(0,0,0,.13);
  --nav-h: 72px;
  --ease-out: cubic-bezier(0.16, 1, 0.3, 1);
}
`;

css = css.replace(/:root \{[\s\S]*?--ease-out: cubic-bezier\(0\.16, 1, 0\.3, 1\);\s*\}/, rootVars);

fs.writeFileSync(cssPath, css, 'utf8');
console.log("CSS contrast fixed!");
