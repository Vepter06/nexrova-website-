# Stage 1: Build the application
FROM node:20-alpine AS builder

WORKDIR /app

# Copy package files
COPY package.json package-lock.json ./

# Install dependencies
RUN npm ci

# Copy source code
COPY . .

# Build the project (outputs to /app/dist)
RUN npm run build

# Stage 2: Serve the static files
FROM nginx:alpine

# Copy built files from builder stage
COPY --from=builder /app/dist /usr/share/nginx/html

RUN echo 'server { \
    listen 80; \
    root /usr/share/nginx/html; \
    index index.html; \
    error_page 404 /404.html; \
    location / { \
    try_files $uri $uri/index.html $uri/ =404; \
    } \
    # IMPORTANT: Fix for port mapping issues \
    absolute_redirect off; \
    }' > /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
