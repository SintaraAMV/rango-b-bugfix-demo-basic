# WordPress + Elementor — Bugfix Express demo

Independent synthetic site in Docker: WordPress, MariaDB, Elementor Free from the official WordPress plugin directory, and WP-CLI. No live client site, paid hosting or Pro subscription.

## Case
The same Elementor page initially applies a fixed desktop width and nowrap to a native text-editor paragraph on mobile, causing a layout defect. The test measures the actual paragraph box instead of Elementor's responsive container wrapper. Desktop uses the same fluid rule in both modes. A scoped must-use WordPress plugin switches to responsive CSS without modifying the Elementor plugin or deleting page content. Automated Chromium tests demonstrate the defect, repair, desktop regression check and CTA navigation.

## Reproduce
Use a disposable Docker environment; this setup uses fixed local test credentials and a loopback-only HTTP port. Never deploy it unchanged on a public host.
- From cms/: bash bootstrap.sh
- npm install; npx playwright install chromium
- npm test -- before
- docker compose -p sintara-cms-demo run --rm -T cli wp --allow-root option update sintara_demo_fixed 1
- npm test -- after
- docker compose -p sintara-cms-demo down -v (destroys only this demo's disposable volumes)
For repeat runs start with fresh demo volumes. CI triggers on pull requests and pushes to this demo branch. It uploads screenshots, generated HTML, computed geometry JSON, setup logs and container diagnostics. Tests assert that the expected repair-mode stylesheet actually loaded; a missing stylesheet cannot be mistaken for a repair. No results are claimed until the workflow completes.

## Scope
Elementor page uses native container, heading, text and button elements populated via WordPress metadata. This demonstrates actual plugin rendering, WordPress CLI setup and responsive CSS repair, not manual editing through the visual builder, Elementor Pro, WooCommerce, paid theme integrations or production migration.
Official references: https://developers.elementor.com/docs/data-structure/ and https://developer.wordpress.org/cli/commands/plugin/install/
