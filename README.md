# Pub/Sub Demo with pg-boss

A simple demonstration of publish-subscribe messaging pattern using [pg-boss](https://github.com/timgit/pg-boss) with PostgreSQL and Bun runtime.

## Features

- Simple pub/sub implementation using pg-boss
- Dockerized PostgreSQL database
- TypeScript support with Bun runtime
- Easy to extend for more complex messaging scenarios

## Installation

1. Install dependencies:

```bash
bun install
```

2. Start PostgreSQL database:

```bash
docker-compose up -d
```

## Running the Demo

```bash
bun run index.ts
```

## How It Works

1. The demo creates a queue named `readme-queue`
2. It publishes a message to the `readme-created` topic
3. It subscribes to the same topic and processes incoming messages
4. When a message is received, it logs the job ID and data

## Configuration

The demo uses the following PostgreSQL connection:
- Host: `localhost`
- Port: `15432` (mapped from container port 5432)
- User: `admin`
- Password: `pass`
- Database: `postgres`

You can modify these in the `index.ts` file or `docker-compose.yaml`.

## Extending the Demo

To add more topics or queues:

```typescript
// Add another topic
await boss.publish("another-topic", { key: "value" });

// Create and work on another queue
const anotherQueue = "another-queue";
await boss.createQueue(anotherQueue);
await boss.subscribe("another-topic", anotherQueue);

await boss.work(anotherQueue, async ([job]) => {
  console.log(`Another queue received: ${JSON.stringify(job.data)}`);
});
```

## Cleanup

To stop and remove the PostgreSQL container:

```bash
docker-compose down -v
```
