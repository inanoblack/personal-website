#!/usr/bin/env python3

"""Build and verify the NanoBlack static website."""

import subprocess
import sys
from pathlib import Path

# Resolve the project root relative to this script's location.
SCRIPT_DIR = Path(__file__).resolve().parent
PROJECT_ROOT = SCRIPT_DIR.parent

# Define the production domain used by canonical URLs and SEO files.
SITE_URL = "https://nanoblack.me"

# Define all expected generated pages and SEO files.
EXPECTED_FILES = [
    Path("dist/index.html"),
    Path("dist/about/index.html"),
    Path("dist/homelab/index.html"),
    Path("dist/baking/index.html"),
    Path("dist/sitemap-index.xml"),
    Path("dist/sitemap-0.xml"),
    Path("dist/robots.txt"),
]

# Define the main pages that must contain SEO metadata.
EXPECTED_PAGES = [
    Path("dist/index.html"),
    Path("dist/about/index.html"),
    Path("dist/homelab/index.html"),
    Path("dist/baking/index.html"),
]


def run_command(command: list[str], description: str) -> None:
    """Execute a command and stop if it fails."""
    print(f"\n{description}", flush=True)

    subprocess.run(
        command,
        cwd=PROJECT_ROOT,
        check=True,
    )


def verify_files() -> None:
    """Check that all expected generated files exist and are non-empty."""
    print("\n[3/3] Verifying generated files...")

    for relative_path in EXPECTED_FILES:
        file_path = PROJECT_ROOT / relative_path

        if not file_path.is_file() or file_path.stat().st_size == 0:
            raise RuntimeError(
                f"Verification failed: {relative_path} is missing or empty."
            )

        print(f"PASS: {relative_path}")


def verify_page_metadata() -> None:
    """Check canonical URLs and Open Graph metadata on main pages."""
    required_metadata = [
        '<link rel="canonical"',
        'property="og:title"',
        'property="og:description"',
    ]

    for relative_path in EXPECTED_PAGES:
        page_path = PROJECT_ROOT / relative_path
        content = page_path.read_text(encoding="utf-8")

        for metadata in required_metadata:
            if metadata not in content:
                raise RuntimeError(
                    f"SEO metadata missing from {relative_path}: {metadata}"
                )

        if f"{SITE_URL}/" not in content:
            raise RuntimeError(f"Production domain missing from {relative_path}.")

        print(f"PASS: SEO metadata in {relative_path}")


def verify_sitemap() -> None:
    """Check that the generated sitemap contains production URLs."""
    sitemap_path = PROJECT_ROOT / "dist/sitemap-0.xml"
    content = sitemap_path.read_text(encoding="utf-8")

    if f"{SITE_URL}/" not in content:
        raise RuntimeError("Production URLs missing from sitemap.")

    print("PASS: Sitemap contains production URLs.")


def verify_robots() -> None:
    """Check that robots.txt references the generated sitemap."""
    robots_path = PROJECT_ROOT / "dist/robots.txt"
    content = robots_path.read_text(encoding="utf-8")

    expected_reference = f"Sitemap: {SITE_URL}/sitemap-index.xml"

    if expected_reference not in content:
        raise RuntimeError("Sitemap URL missing or incorrect in robots.txt.")

    print("PASS: robots.txt references the sitemap.")


def main() -> int:
    """Run the complete build and verification workflow."""
    print("======================================")
    print(" NanoBlack - Build and Verify")
    print("======================================")

    if not (PROJECT_ROOT / "package.json").is_file():
        print("ERROR: package.json not found.")
        return 1

    try:
        # Generate Astro content and route types.
        run_command(
            ["npx", "astro", "sync"],
            "[1/3] Synchronizing Astro...",
        )

        # Build the static website.
        run_command(
            ["npm", "run", "build"],
            "[2/3] Building website...",
        )

        # Verify generated pages, SEO metadata, and SEO files.
        verify_files()
        verify_page_metadata()
        verify_sitemap()
        verify_robots()

    except subprocess.CalledProcessError as error:
        print(f"\nERROR: Command failed with exit code {error.returncode}.")
        return error.returncode or 1

    except (RuntimeError, OSError) as error:
        print(f"\nERROR: {error}")
        return 1

    print("\n======================================")
    print(" BUILD AND VERIFICATION SUCCESSFUL")
    print("======================================")

    return 0


if __name__ == "__main__":
    sys.exit(main())
