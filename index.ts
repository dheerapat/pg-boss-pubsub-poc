import { PgBoss } from "pg-boss";

async function readme() {
  const boss = new PgBoss("postgres://admin:pass@localhost:15432/postgres");
  boss.on("error", console.error);

  await boss.start();

  const queue = "readme-queue";
  await boss.createQueue(queue);
  await boss.publish("readme-created", { arg1: "read me" });
  await boss.subscribe("readme-created", queue);

  await boss.work(queue, async ([job]) => {
    if (!job) {
      throw new Error();
    }
    console.log(`received job ${job.id} with data ${JSON.stringify(job.data)}`);
  });
}

readme().catch((err) => {
  console.log(err);
  process.exit(1);
});
