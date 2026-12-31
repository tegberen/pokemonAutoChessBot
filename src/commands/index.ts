import type { Command } from "../lib/command";
import * as birdwatch from "./catching/birdwatch";
import * as dig from "./catching/dig";
import * as explore from "./catching/explore";
import * as fish from "./catching/fish";
import * as flower from "./catching/flower";
import * as pet from "./catching/pet";
import * as focus from "./focus";
import * as curry from "./fun/curry";
import * as meta from "./fun/meta";
import * as oracle from "./fun/oracle";
import * as rave from "./fun/rave";
import { commands as funReplies } from "./fun/replies";
import * as scooby from "./fun/scooby";
import * as vote from "./fun/vote";
import * as contribution from "./info/contribution";
import { commands as infoReplies } from "./info/replies";

export const commands: Command[] = [
	birdwatch,
	dig,
	explore,
	fish,
	flower,
	pet,
	curry,
	meta,
	oracle,
	rave,
	scooby,
	vote,
	contribution,
	focus,
	...funReplies,
	...infoReplies,
];
