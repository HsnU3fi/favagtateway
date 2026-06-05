# b2c image

From ubuntu:16.04

# Install nodejs for gulp
RUN usermod -u 1000 www-data && groupmod -g 1000 www-data && apt-get update && apt-get install -y curl vim ca-certificates && \
        curl https://deb.nodesource.com/setup_6.x | bash && apt-get update && apt-get install -y nginx nodejs git make && \
        chown -R www-data. /var/www

# Copy entrypoint
COPY entrypoint.sh /

RUN whoami

# Copy necessary files
COPY ["package.json", "/var/www/"]

# Get and compile requirement
RUN cd /var/www && npm install && apt-get autoremove --purge -y make git && chmod +x /entrypoint.sh

# Copy project files
COPY . /var/www

RUN echo pooya
# Define working directory.
WORKDIR /var/www/

# Default command
ENTRYPOINT ["/entrypoint.sh"]

