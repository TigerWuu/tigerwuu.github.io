import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve(process.cwd(), 'dist');

if (!fs.existsSync(distDir)) {
  console.error('dist directory does not exist. Run vite build first.');
  process.exit(1);
}

// 1. Disable Jekyll processing on GitHub Pages
fs.writeFileSync(path.join(distDir, '.nojekyll'), '');

// 2. Generate instant redirect stubs for legacy HTML URLs
const legacyRedirects = {
  'about.html': './#/about',
  'projects.html': './#/projects',
  'activities.html': './#/activities',
  'hobbies.html': './#/hobbies',
  'hobbies_TT.html': './#/hobbies/table-tennis',
  'hobbies_Aca.html': './#/hobbies/academic',
  'contact.html': './#/contact',
};

for (const [filename, target] of Object.entries(legacyRedirects)) {
  const html = `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta http-equiv="refresh" content="0; url=${target}" />
    <link rel="canonical" href="${target}" />
    <title>Redirecting — Wuu's World</title>
    <script>
      window.location.replace('${target}');
    </script>
  </head>
  <body style="font-family: system-ui, sans-serif; padding: 2rem; text-align: center;">
    <p>Redirecting to <a href="${target}">${target}</a>...</p>
  </body>
</html>
`;
  fs.writeFileSync(path.join(distDir, filename), html, 'utf-8');
}

console.log(
  `postbuild: created .nojekyll and ${Object.keys(legacyRedirects).length} legacy redirect pages in dist/.`
);
