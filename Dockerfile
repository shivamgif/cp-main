# Use the official Node.js 20 Slim Image
FROM node:20-slim

# Install pnpm
RUN npm install -g pnpm

# Set the working directory in the container
WORKDIR /app

# Copy package.json and yarn.lock
COPY package.json pnpm-lock.yaml ./

# Install dependencies using Yarn
RUN pnpm install --frozen-lockfile

# Copy the rest of the application files
COPY . .

# Build the Next.js application
RUN pnpm build

# Define the port the container will listen on
EXPOSE 3000

# Start the Next.js server
CMD ["yarn", "start"]