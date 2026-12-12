ARG NGINX_IMAGE=nginx:stable-alpine
FROM ${NGINX_IMAGE}
COPY deploy/default.conf /etc/nginx/conf.d/default.conf
COPY dist/ /srv/site/
EXPOSE 8080
