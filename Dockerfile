# Portafolio estático servido con nginx
FROM nginx:1.27-alpine

COPY nginx.conf /etc/nginx/conf.d/default.conf

COPY index.html style.css favicon.svg i18n.js main.js viz-center.js viz-core.js viz-a.js viz-b.js viz-c.js viz-d.js chat.js /usr/share/nginx/html/
COPY pdfs/ /usr/share/nginx/html/pdfs/

EXPOSE 80
