
#!/usr/bin/env bash

# Stop immediately if a command fails or an unset variable is used.
set -Eeuo pipefail

# Resolve the project root relative to this script's location.
SCRIPT_DIR="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_ROOT="$(cd -- "${SCRIPT_DIR}/.." && pwd)"

cd "${PROJECT_ROOT}"

# Define the production domain used by canonical URLs and SEO files.
SITE_URL="https://nanoblack.me"

echo "======================================"
echo " NanoBlack - Build and Verify"
echo "======================================"

# Verify that this is the expected project directory.
if [[ ! -f package.json ]]; then
    echo "ERROR: package.json not found."
    exit 1
fi

# Generate Astro content and route types.
echo ""
echo "[1/3] Synchronizing Astro..."
npx astro sync

# Build the static website.
echo ""
echo "[2/3] Building website..."
npm run build

# Verify generated pages and SEO files.
echo ""
echo "[3/3] Verifying generated files..."

EXPECTED_FILES=(
    "dist/index.html"
    "dist/about/index.html"
    "dist/homelab/index.html"
    "dist/baking/index.html"
    "dist/sitemap-index.xml"
    "dist/sitemap-0.xml"
    "dist/robots.txt"
)

for file in "${EXPECTED_FILES[@]}"; do
    if [[ -s "${file}" ]]; then
        echo "PASS: ${file}"
    else
        echo "FAIL: ${file} is missing or empty."
        exit 1
    fi
done

# Verify canonical URLs and Open Graph metadata on every main page.
EXPECTED_PAGES=(
    "dist/index.html"
    "dist/about/index.html"
    "dist/homelab/index.html"
    "dist/baking/index.html"
)

for page in "${EXPECTED_PAGES[@]}"; do
    if ! grep -Fq '<link rel="canonical"' "${page}"; then
        echo "FAIL: Canonical URL missing from ${page}."
        exit 1
    fi

    if ! grep -Fq 'property="og:title"' "${page}"; then
        echo "FAIL: Open Graph title missing from ${page}."
        exit 1
    fi

    if ! grep -Fq 'property="og:description"' "${page}"; then
        echo "FAIL: Open Graph description missing from ${page}."
        exit 1
    fi

    if ! grep -Fq "${SITE_URL}/" "${page}"; then
        echo "FAIL: Production domain missing from ${page}."
        exit 1
    fi

    echo "PASS: SEO metadata in ${page}"
done

# Verify the sitemap references the production domain.
if ! grep -Fq "${SITE_URL}/" dist/sitemap-0.xml; then
    echo "FAIL: Production URLs missing from sitemap."
    exit 1
fi

echo "PASS: Sitemap contains production URLs."

# Verify robots.txt references the sitemap.
if ! grep -Fq "Sitemap: ${SITE_URL}/sitemap-index.xml" dist/robots.txt; then
    echo "FAIL: Sitemap URL missing or incorrect in robots.txt."
    exit 1
fi

echo "PASS: robots.txt references the sitemap."

echo ""
echo "======================================"
echo " BUILD AND VERIFICATION SUCCESSFUL"
echo "======================================"
