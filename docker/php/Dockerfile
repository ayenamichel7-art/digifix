FROM php:8.3-cli

# Update and install dependencies
RUN apt-get update && apt-get install -y \
    git \
    curl \
    libpng-dev \
    libonig-dev \
    libxml2-dev \
    libpq-dev \
    libzip-dev \
    zip \
    unzip \
    && apt-get clean && rm -rf /var/lib/apt/lists/*

# Install PHP extensions for PostgreSQL and Laravel
RUN docker-php-ext-install pdo pdo_pgsql mbstring exif pcntl bcmath gd zip

# Install Composer
COPY --from=composer:latest /usr/bin/composer /usr/bin/composer

# Create a non-root user for security
RUN groupmod -g 1000 www-data && usermod -u 1000 www-data

WORKDIR /var/www

# Fix permissions
RUN chown -R www-data:www-data /var/www

# Switch to non-root user
USER www-data

# Expose port and start Artisan server
EXPOSE 8000
CMD bash -c "composer install && php artisan serve --host=0.0.0.0 --port=8000"
