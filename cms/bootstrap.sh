#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
export COMPOSE_PROJECT_NAME=sintara-cms-demo
docker compose up -d db wordpress
ready=0
for i in {1..90}; do
  if curl -fsS -o /dev/null http://127.0.0.1:8080/wp-admin/install.php; then ready=1; break; fi
  sleep 2
done
test "$ready" = 1
wp() { docker compose run --rm -T cli wp --allow-root "$@"; }
wp core install --url=http://127.0.0.1:8080 --title="Northline Studio Demo" --admin_user=demo_admin --admin_password=ci-admin-only-2026 --admin_email=demo@example.invalid --skip-email
wp plugin install elementor --version=4.4.3 --activate
wp plugin is-active elementor
docker compose exec -T wordpress mkdir -p /var/www/html/wp-content/mu-plugins
docker compose cp lab/sintara-layout.php wordpress:/var/www/html/wp-content/mu-plugins/sintara-layout.php
wp eval-file /lab/seed.php
wp option get page_on_front
wp post meta get "$(wp option get page_on_front)" _elementor_data
wp core version
wp plugin get elementor --field=version
