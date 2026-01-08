# Test-github-service

Test service for GitHub integration validation

## Overview

This service is part of The Farm fantasy baseball microservices platform.

## Getting Started

### Prerequisites

- Node.js 20+
- npm or yarn
- PostgreSQL 15+

- Redis 7+


### Installation

```bash
npm install
```

### Development

```bash
npm run start:dev
```

The service will be available at `http://localhost:3008`


### API Documentation

Swagger documentation is available at `http://localhost:3008/api/docs`



### Database

```bash
# Generate migrations
npm run db:generate

# Run migrations
npm run db:migrate

# Open Drizzle Studio
npm run db:studio
```


## API Endpoints

### Health Check

- `GET /api/health` - Basic health check
- `GET /api/health/ready` - Readiness check

## Architecture

This service follows The Farm's standard microservice patterns:

- NestJS framework with TypeScript
- Drizzle ORM for database access

- Redis for caching

- Class-validator for input validation
- Swagger for API documentation


## Environment Variables

See `.env.example` for required environment variables.
