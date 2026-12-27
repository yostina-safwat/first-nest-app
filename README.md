# first-nest-app

NestJS app with a `brand` module and MongoDB.

## What's inside

- Modules, controllers, providers (service + repository)
- Pipes and validation (class-validator, zod)
- Global exception filter
- Config module with `.env`
- MongoDB connection with Mongoose
- Mailer module (gmail)
- Caching with Redis

## Run

```bash
npm install
cp .env.example .env
npm run start:dev
```

MongoDB and Redis need to be running, and the values in `.env` filled in.

Sample requests are in `docs/request.http`.

## Endpoints

| Method | URL             |
| ------ | --------------- |
| POST   | `/brand/create` |
| GET    | `/brand`        |
| GET    | `/brand/:id`    |
