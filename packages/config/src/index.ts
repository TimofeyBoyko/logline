import { z } from "zod";

const EnvSchema = z.object({
	DATABASE_URL: z.string(),
	REDIS_URL: z.string(),

	COMMANDS_QUEUE_NAME: z.string().default("commands"),
	OUTBOUND_QUEUE_NAME: z.string().default("outbound"),

	TELEGRAM_BOT_TOKEN: z.string().optional(),
	BOT_WEBHOOK_SECRET: z.string().optional(),
	ENCRYPTION_KEY: z.string().optional(),
});

export const env = EnvSchema.parse(process.env);
