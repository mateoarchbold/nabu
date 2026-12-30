#!/bin/bash
# Copies the Nabu app from the old site (lodge-repository-1) into this repo,
# renaming the app page to app.html and pointing everything at nabuapp.online.
# Usage: tools/sync.sh /path/to/lodge-repository-1
set -e
SRC="${1:-../lodge-repository-1}"
DST="$(cd "$(dirname "$0")/.." && pwd)"
for f in index15budgetingappcss.css index15budgetingappjs.js nabu-sw.js nabu-manifest.webmanifest \
         nabu-favicon.svg nabu-icon-180.png nabu-icon-192.png nabu-icon-512.png nabu-icon-maskable-512.png \
         nabu-qrcode.js cam.html pricing.html terms.html privacy.html; do
  cp "$SRC/$f" "$DST/$f"
done
cp "$SRC/index15budgetingapphtml.html" "$DST/app.html"
cd "$DST"
sed -i 's/index15budgetingapphtml\.html/app.html/g; s/index15budgetingapphtml/app.html/g' \
  app.html nabu-sw.js nabu-manifest.webmanifest pricing.html terms.html privacy.html index15budgetingappjs.js
sed -i 's#https://lalogia\.pro#https://nabuapp.online#g; s#>lalogia\.pro<#>nabuapp.online<#g' terms.html privacy.html index15budgetingappjs.js
# Pricing/terms/privacy: the brand logo and "Back" go to the home page
sed -i 's#<a class="brand" href="app.html">#<a class="brand" href="./">#' pricing.html
echo "synced from $SRC"
sed -i 's#<a href="terms.html\#refunds">Refund policy</a>#<a href="refunds.html">Refund policy</a>#; s#<a href="mailto:defytheoddsfractal@gmail.com">Contact</a>#<a href="contact.html">Contact</a>#' pricing.html
