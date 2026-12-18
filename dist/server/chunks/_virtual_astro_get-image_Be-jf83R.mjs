import { t as createConsoleLogger } from "./console_DOuR0Suu.mjs";
import { l as level } from "./consts_CcHM3vWH.mjs";
import { n as getImage$1 } from "./assets_JP-JRqZM.mjs";
// \0virtual:astro:get-image
var imageConfig = {
	"endpoint": {
		"entrypoint": "astro/assets/endpoint/node",
		"route": "/_image/"
	},
	"service": {
		"entrypoint": "./src/plugins/webp-image-service.mjs",
		"config": {
			"webp": {
				"smartSubsample": true,
				"effort": 5
			},
			"preserveOriginalWebp": true
		}
	},
	"dangerouslyProcessSVG": false,
	"domains": [],
	"remotePatterns": [],
	"layout": "none",
	"responsiveStyles": false
};
Object.defineProperties(imageConfig, {
	assetQueryParams: {
		value: void 0,
		enumerable: false,
		configurable: true
	},
	staticImageConfig: {
		value: {
			"base": "/",
			"assetsDir": "_astro"
		},
		enumerable: false,
		configurable: true
	}
});
var _astroLogger = createConsoleLogger({ level });
var _runtimeLogger = {
	info: (message) => _astroLogger.info(null, message),
	warn: (message) => _astroLogger.warn(null, message),
	error: (message) => _astroLogger.error(null, message)
};
var getImage = async (options) => await getImage$1(options, imageConfig, _runtimeLogger);
export { getImage };
