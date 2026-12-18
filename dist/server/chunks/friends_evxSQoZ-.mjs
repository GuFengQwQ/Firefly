// src/content/spec/friends.mdx?astroPropagatedAssets
async function getMod() {
	return import("./friends_wz_uwKtk.mjs");
}
var defaultMod = {
	__astroPropagation: true,
	getMod,
	collectedLinks: [],
	collectedStyles: [],
	collectedScripts: []
};
export { defaultMod as default };
