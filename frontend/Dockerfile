FROM node:18-alpine

WORKDIR /app

# Copy package files first for better caching
COPY package*.json ./
COPY package-lock.json ./

# Install ALL dependencies (including dev dependencies needed for build)
RUN npm ci

# Copy source code
COPY . .

# Build the application
RUN npm run build

# Expose port
EXPOSE 3000

# Install serve globally to serve the build
RUN npm install -g serve

# Serve the built application
CMD ["serve", "-s", "dist", "-l", "3000"]