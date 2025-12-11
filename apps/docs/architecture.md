# Architecture Overview

## System Components
1. **API Service**: Fastify REST API for schedule management
2. **Worker Service**: Headless job execution engine
3. **Web Dashboard**: Next.js monitoring interface
4. **Database**: PostgreSQL with Prisma ORM
5. **SDK**: TypeScript client library

## Data Flow
1. Client creates schedule via SDK → API Service
2. API Service stores schedule in PostgreSQL
3. Worker Service polls for due schedules
4. Worker executes HTTP requests to target URLs
5. Results stored in execution logs
6. Web Dashboard displays monitoring data

## Key Technologies
- Node.js 22+
- TypeScript 5+
- PostgreSQL 16+
- Prisma ORM
- Fastify
- Next.js 14
- TurboRepo
- Docker Compose

## Deployment Architecture
- Containerized services
- Horizontal scaling for worker nodes
- Database connection pooling
- Health checks and monitoring endpoints


## Security Considerations
- JWT authentication
- Rate limiting
- Input validation
- HTTPS enforcement
- Secret management