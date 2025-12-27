import { env } from "@logline/config";
import { Queue } from "bullmq";

export const redisConnection = { url: env.REDIS_URL };

export const commandsQueue = new Queue(env.COMMANDS_QUEUE_NAME, {
	connection: redisConnection,
});

export const outboundQueue = new Queue(env.OUTBOUND_QUEUE_NAME, {
	connection: redisConnection,
});
