# FROM php:8.3-fpm

# RUN apt-get update && apt-get install -y \
#   git unzip libicu-dev libzip-dev libpng-dev libjpeg-dev libfreetype6-dev \
#   && docker-php-ext-configure gd --with-freetype --with-jpeg \
#   && docker-php-ext-install pdo_mysql intl zip gd \
#   && rm -rf /var/lib/apt/lists/*

# # Composer
# COPY --from=composer:2 /usr/bin/composer /usr/bin/composer

# WORKDIR /var/www/html
FROM php:8.2-fpm

# 基本パッケージ
RUN apt-get update && apt-get install -y \
    git zip unzip libzip-dev libonig-dev curl \
    && docker-php-ext-install pdo_mysql mbstring zip

# Composer インストール
COPY --from=composer:2 /usr/bin/composer /usr/bin/composer

WORKDIR /var/www/html