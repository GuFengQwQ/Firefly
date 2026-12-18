import cards from "../../data/studio-cards.json" with { type: "json" };
import { defaults } from "./display.ts";

export type Namecard = (typeof cards)[number] & { operator?: string };
export const namecards: Namecard[] = cards;
const byId = new Map(namecards.map((card) => [card.id, card]));
const rotation = [
	defaults.profileCard,
	"business_card_topic_normal_3",
	"business_card_topic_bp_1_2",
	"business_card_topic_bp_1_3",
];

export function validCard(id: unknown): id is string {
	return typeof id === "string" && byId.has(id);
}

export function namecard(id: string): Namecard {
	return byId.get(id) ?? byId.get(defaults.profileCard) ?? namecards[0];
}

// Existing links retain the four previous backgrounds until customized.
export function friendCard(
	id: number,
	custom: string,
	fallback: string,
): Namecard {
	return namecard(custom || fallback || rotation[id % rotation.length]);
}
