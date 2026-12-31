import dotenv from "dotenv";

dotenv.config();

export const botToken = process.env.BOT_TOKEN;
export const applicationId = process.env.CLIENT_TOKEN;
export const guildIds = [
	process.env.SERVER_TOKEN1,
	process.env.SERVER_TOKEN2,
].filter((id): id is string => !!id);
export const port = process.env.PORT || 3000;
export const raveChannelId = () => process.env.RAVE_CHANNEL_ID;
