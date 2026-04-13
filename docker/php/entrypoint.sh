#!/bin/bash
echo "Installing/Updating Composer dependencies..."
composer install --no-interaction --prefer-dist --optimize-autoloader

echo "Fixing storage permissions (in case volume overrides them)..."
chown -R www-data:www-data /var/www/storage /var/www/bootstrap/cache || true

echo "Optimizing Laravel (optional)..."
php artisan optimize:clear

echo "Starting Apache..."
exec apache2-foreground
