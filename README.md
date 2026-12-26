# DevOps Assignment — Abdul Wasay

**Student ID:** SE241073

## Project

A small Node.js HTTP app packaged with Docker and checked by GitHub Actions.

## Run locally

```bash
npm start
```

Open `http://localhost:3000/` to see the app response.

## Build and run with Docker

```bash
docker build -t abdulwasay-se241073-devops .
docker run --rm -p 3000:3000 abdulwasay-se241073-devops
```

GitHub Actions runs on pushes and pull requests to `main`. It starts the app, checks its HTTP response, and builds the Docker image.
