#!/bin/bash
# Sternblick — GitHub setup script
# Kjør dette skriptet fra din Mac terminal i prosjektmappa

set -e

echo "→ Renser eventuell sandkasse-skadet .git-mappe..."
if [ -d .git ]; then
  if ! rm -rf .git 2>/dev/null; then
    echo ""
    echo "  Kunne ikke slette .git uten sudo. Prøver med sudo:"
    sudo rm -rf .git
  fi
fi

echo "→ Initialiserer fresh git-repo..."
git init -b main

echo "→ Setter lokal git-identitet (bare for dette repoet)..."
git config user.email "mojo@lyse.net"
git config user.name "Morten Johnsen"

echo "→ Setter standard ignore..."
# .gitignore er allerede på plass

echo "→ Legger til alle filer..."
git add .

echo "→ Lager initial commit..."
git commit -m "Initial commit — Sternblick boutique recruitment site

Next.js 14 + Tailwind CSS, norsk-først, klar for Vercel.

Sider: forside (cinematisk hero med ord-rotator),
metode (Hogan psykometri + radar chart), tjenester
(fastpris-modell), om oss (Vidar-portrett, kontorer),
kontakt (direkte kontaktkort)."

echo ""
echo "✓ Lokal git er klar."
echo ""
echo "─────────────────────────────────────────────────"
echo "Neste steg — velg ÉN av disse:"
echo "─────────────────────────────────────────────────"
echo ""
echo "ALTERNATIV A — gh CLI (raskest, hvis du har gh installert):"
echo ""
echo "    gh repo create coneqtmojo/sternblick-web --public --source=. --remote=origin --push"
echo ""
echo "ALTERNATIV B — manuelt:"
echo ""
echo "    1. Gå til https://github.com/new"
echo "    2. Navn: sternblick-web"
echo "    3. IKKE huk av for README, .gitignore eller license"
echo "    4. Klikk 'Create repository'"
echo "    5. Kjør disse kommandoene:"
echo ""
echo "       git remote add origin https://github.com/coneqtmojo/sternblick-web.git"
echo "       git push -u origin main"
echo ""
echo "─────────────────────────────────────────────────"
echo "Etter push — deploy til Vercel:"
echo "─────────────────────────────────────────────────"
echo ""
echo "    1. Gå til https://vercel.com/new"
echo "    2. Importer sternblick-web"
echo "    3. Klikk Deploy — det er alt"
echo ""
