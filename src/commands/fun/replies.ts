import { replyCommand } from "../../lib/command";
import { pick } from "../../lib/random";

const gifs = [
	"https://media3.giphy.com/media/v1.Y2lkPTc5MGI3NjExMDNuYWozZm95cDR2eGZwN3Y1ZTIwaWJqYnVjMzcxcDlveXp2Mm1lbyZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/IFaUfRBSV6rWeGFSye/giphy.gif",
	"https://media0.giphy.com/media/v1.Y2lkPTc5MGI3NjExZmg4dTVrMzB5YmU3dGNtY3g4c3pyZ2I4djNuZ3ptczFseHFoaGlkeiZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/VIPfTy8y1Lc5iREYDS/giphy.gif",
	"https://media3.giphy.com/media/v1.Y2lkPTc5MGI3NjExOXpnbzVqNnF1OXRueXZnbmV4b3VnbmNvMTB0NjNxZ2I1cjlla2trYSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/Y4VkyhG1RO7pQbQFhF/giphy.gif",
	"https://media4.giphy.com/media/v1.Y2lkPTc5MGI3NjExM2VjMGczdzhqOXJidGI2bjc0bTVudjAxaGRsZHl1cDZxOTU5dDhnOCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/RUQL7vIPJZ5xoDDcqV/giphy.gif",
	"https://media0.giphy.com/media/v1.Y2lkPTc5MGI3NjExNXloY3lybGtqMGlqbmFjc3R3bDJlYzB0dTdhN2lnbnU4cW8yNG54dSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/GyMM5HbTjiMIUPsKmL/giphy.gif",
	"https://media0.giphy.com/media/v1.Y2lkPTc5MGI3NjExNXdwajZpZnhucDFucGZtbHR1dDljMDdmOWMxZWU5YzV3dmlidHl3diZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/lCqRKYWcq6Uj1Wi4ni/giphy.gif",
];

export const commands = [
	replyCommand("curse", "me olmec, you curse ritual", () => ({
		content:
			"⚐︎♒︎🕯︎ ☹︎□︎❒︎♎︎ ⧫︎♒︎♋︎⧫︎ ⬥︎♒︎♓︎♍︎♒︎ ⧫︎♒︎⍓︎ ⬧︎♒︎♋︎●︎●︎ ♌︎♏︎📪︎ □︎♐︎ ⧫︎♒︎♏︎ ✌︎●︎❍︎♓︎♑︎♒︎⧫︎⍓︎ ♌︎♏︎♓︎■︎♑︎📬︎ ✋︎ ⬧︎♒︎♋︎●︎●︎ ⬧︎◻︎❒︎♏︎♋︎♎︎ ⧫︎♒︎♏︎ ☹︎□︎❒︎♎︎🕯︎⬧︎ ♐︎♋︎♓︎⧫︎♒︎📪︎ ♍︎□︎❍︎❍︎♓︎⧫︎ ⬧︎♓︎■︎⬧︎ ◆︎■︎♎︎♏︎❒︎ ⍓︎□︎◆︎❒︎ ♑︎◆︎♓︎♎︎♋︎■︎♍︎♏︎📪︎ ⬧︎□︎ ◻︎●︎♏︎♋︎⬧︎♏︎📪︎ ●︎♏︎■︎♎︎ ❍︎♏︎ ⍓︎□︎◆︎❒︎ ♌︎●︎♏︎⬧︎⬧︎♓︎■︎♑︎ ♋︎■︎♎︎ ♒︎♏︎♏︎♎︎⬧︎ ❍︎⍓︎ ⬥︎□︎❒︎♎︎⬧︎📪︎ 🏱︎☹︎💧︎ ☝︎✋︎✞︎☜︎ ⚐︎☝︎☜︎☼︎🏱︎⚐︎☠︎",
	})),
	replyCommand("fire", "me olmec, you burn the kitchen", () => ({
		content: pick(gifs),
	})),
	replyCommand("gamble", "always roll", () => ({
		content:
			"https://media1.giphy.com/media/v1.Y2lkPTc5MGI3NjExdTVjcGk4ZzJrZzBhbHVnaTE1ZGRldGlrc2l0N2JhYTI3amF3MHc0dSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/ywGp4PMJdeLyuRq7vJ/giphy.gif",
	})),
	replyCommand("prayer", "me olmec, you praying", () => ({
		content: `Our Curry, who art in France,\n
hallowed be thy username,\n
thy patch notes come,\n
thy will be broken,\n
on PAC as it is in JAC.\n
Give us this day our daily idea threads.\n
And forgive us our meta spammers,\n
as we forgive those\n
who ghost 8 against us.\n
And lead us not into rage queuing,\n
but deliver us from togeghost.\n
For thine is the creator of Pokémon autochess,\n
and the balancer, and the developer,\n
for ever and ever.\n
Amen`,
	})),
];
