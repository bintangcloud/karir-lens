#!/usr/bin/env sh
set -e

mkdir -p storage/app/public/avatars storage/app/public/company-logos storage/app/public/cvs

rm -rf public/storage
php artisan storage:link || true

php artisan config:clear
php artisan migrate --force
php artisan db:seed --force

exec php artisan serve --host=0.0.0.0 --port="${PORT:-8000}"
