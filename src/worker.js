import { Worker } from "bullmq";
import { connection } from "./queue/connection.js";
import { processSummaryJob } from "./queue/jobWorker.js";

const worker = new Worker(
  "summaryQueue",
  async job => {
    await processSummaryJob(job);
  },
  { connection ,
    concurrency: 5
  }
);

worker.on("completed", job => {
  console.log(`Job ${job.id} completed`);
});

worker.on("failed", (job, err) => {
  console.error(`Job ${job.id} failed:`, err);
});