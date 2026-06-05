#!/bin/bash
if [ $1 == "nginx" ]; then
        cat >/etc/nginx/sites-available/default<<EOL
server {
    listen 80 default_server;

    location / {
        root /var/www/dist;
        index index.html index.htm;      
        try_files \$uri \$uri/ /index.html;
    }
}
EOL
        # Nginx conf
        cat >/etc/nginx/nginx.conf <<EOL
user www-data;
worker_processes auto;
pid /run/nginx.pid;
daemon off;

events {
    worker_connections  1024;
}


http {
        sendfile on;
        tcp_nopush on;
        tcp_nodelay on;
        keepalive_timeout 65;
        types_hash_max_size 2048;
        include       /etc/nginx/mime.types;
        default_type  application/octet-stream;

        #tcp_nopush     on;

        ssl_protocols TLSv1 TLSv1.1 TLSv1.2; # Dropping SSLv3, ref: POODLE
        ssl_prefer_server_ciphers on;

        gzip on;
        gzip_http_version  1.1;
        gzip_comp_level    5;
        gzip_min_length    256;
        gzip_proxied       any;
        gzip_vary          on;
        gzip_types
        application/atom+xml
        application/javascript
        application/json
        application/rss+xml
        application/vnd.ms-fontobject
        application/x-font-ttf
        application/x-web-app-manifest+json
        application/xhtml+xml
        application/xml
        font/opentype
        image/svg+xml
        image/x-icon
        text/css
        text/plain
        text/x-component;

        include /etc/nginx/conf.d/*.conf;
        include /etc/nginx/sites-enabled/*;
}
EOL
	npm run build
	chown -R www-data. /var/www
        nginx
elif [ $1 == "bash" ]; then
        bash
fi

