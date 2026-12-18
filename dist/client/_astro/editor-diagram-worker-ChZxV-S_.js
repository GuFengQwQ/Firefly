let ce = null;
function nt(e, t = []) {
	return {
		defaultLoader: e,
		requiredWasmExports: t,
		wasmModule: null,
		initPromise: null,
		supportedDiagramsCache: null,
		diagramFamilyCapabilitiesCache: null,
		runtimeCatalogCache: null,
		themeCatalogCache: null,
		supportedThemesCache: null
	};
}
function Zt(e) {
	return ce ?? e;
}
function G(e, t) {
	const r = ce;
	ce = e;
	try {
		return t();
	} finally {
		ce = r;
	}
}
function st() {
	const e = globalThis.process, t = e?.release?.name === "node" && typeof e.versions?.node == "string", r = "Deno" in globalThis, i = "Bun" in globalThis;
	if (t || r || i) throw new Error("Merman browser packages require a browser main-thread or Web Worker realm. Use a native or Node transport for SSR and server runtimes.");
	const n = typeof window < "u" && typeof document < "u", s = globalThis.WorkerGlobalScope, o = typeof s == "function" && globalThis instanceof s;
	if (!n && !o) throw new Error("Merman browser packages require a browser main-thread or Web Worker realm. Use a native or Node transport for SSR and Node.js.");
}
function Qt(e, t) {
	return typeof e == "function" ? {
		loader: e,
		wasm: t
	} : e?.loader && e.wasm === void 0 ? {
		loader: e.loader,
		wasm: t
	} : e;
}
function er(e, t, r, i = []) {
	const n = nt(e, i), s = {};
	for (const [o, a] of Object.entries(t)) s[o] = o === "initMerman" && r !== void 0 ? (c) => G(n, () => a(Qt(c, r))) : (...c) => G(n, () => a(...c));
	return s;
}
function Te(e, t) {
	const r = JSON.stringify(e, (i, n) => {
		if (typeof n == "number" && !Number.isFinite(n)) throw new TypeError(`${t} contains a non-finite number`);
		return n;
	});
	if (r === void 0) throw new TypeError(`${t} must be JSON-serializable`);
	return r;
}
const tr = "^[a-z0-9][a-z0-9-]*$", rr = "^[a-z][a-z0-9_-]*$", ir = [
	{
		id: "analysis",
		implication_ids: []
	},
	{
		id: "ascii",
		implication_ids: []
	},
	{
		id: "editor",
		implication_ids: []
	},
	{
		id: "fixes",
		implication_ids: ["analysis"]
	},
	{
		id: "icons",
		implication_ids: []
	},
	{
		id: "jpeg",
		implication_ids: []
	},
	{
		id: "layout-cytoscape",
		implication_ids: ["svg"]
	},
	{
		id: "layout-elk",
		implication_ids: ["svg"]
	},
	{
		id: "markdown",
		implication_ids: []
	},
	{
		id: "math",
		implication_ids: ["svg"]
	},
	{
		id: "native-fonts",
		implication_ids: []
	},
	{
		id: "network-icons",
		implication_ids: []
	},
	{
		id: "parallel-markdown",
		implication_ids: []
	},
	{
		id: "pdf",
		implication_ids: []
	},
	{
		id: "png",
		implication_ids: []
	},
	{
		id: "rustdoc",
		implication_ids: ["layout-cytoscape", "markdown"]
	},
	{
		id: "shell-completions",
		implication_ids: []
	},
	{
		id: "svg",
		implication_ids: []
	},
	{
		id: "system-clock",
		implication_ids: []
	},
	{
		id: "system-random",
		implication_ids: []
	},
	{
		id: "system-timezone",
		implication_ids: []
	},
	{
		id: "system-timing",
		implication_ids: []
	}
], at = [{
	id: "binding-result",
	version: 1
}, {
	id: "operation-metadata",
	version: 1
}], nr = [
	{
		id: "ascii-capabilities",
		required_capability_id: "ascii"
	},
	{
		id: "diagram-family-capabilities",
		required_capability_id: null
	},
	{
		id: "lint-rule-catalog",
		required_capability_id: "analysis"
	},
	{
		id: "supported-diagrams",
		required_capability_id: null
	},
	{
		id: "supported-themes",
		required_capability_id: null
	},
	{
		id: "theme-catalog",
		required_capability_id: null
	}
], ot = [
	{
		id: "ascii",
		always_available: !1,
		any_capability_ids: ["ascii"],
		requires_svg_pipeline: !1
	},
	{
		id: "environment",
		always_available: !1,
		any_capability_ids: [],
		requires_svg_pipeline: !0
	},
	{
		id: "fixed_local_offset_minutes",
		always_available: !0,
		any_capability_ids: [],
		requires_svg_pipeline: !1
	},
	{
		id: "fixed_today",
		always_available: !0,
		any_capability_ids: [],
		requires_svg_pipeline: !1
	},
	{
		id: "fixed_unix_millis",
		always_available: !0,
		any_capability_ids: [],
		requires_svg_pipeline: !1
	},
	{
		id: "jpeg",
		always_available: !1,
		any_capability_ids: ["jpeg"],
		requires_svg_pipeline: !1
	},
	{
		id: "layout",
		always_available: !1,
		any_capability_ids: [],
		requires_svg_pipeline: !0
	},
	{
		id: "lint",
		always_available: !1,
		any_capability_ids: ["analysis"],
		requires_svg_pipeline: !1
	},
	{
		id: "parse",
		always_available: !0,
		any_capability_ids: [],
		requires_svg_pipeline: !1
	},
	{
		id: "pdf",
		always_available: !1,
		any_capability_ids: ["pdf"],
		requires_svg_pipeline: !1
	},
	{
		id: "raster",
		always_available: !1,
		any_capability_ids: ["jpeg", "png"],
		requires_svg_pipeline: !1
	},
	{
		id: "resources",
		always_available: !0,
		any_capability_ids: [],
		requires_svg_pipeline: !1
	},
	{
		id: "runtime_policy",
		always_available: !0,
		any_capability_ids: [],
		requires_svg_pipeline: !1
	},
	{
		id: "site_config",
		always_available: !0,
		any_capability_ids: [],
		requires_svg_pipeline: !1
	},
	{
		id: "svg",
		always_available: !1,
		any_capability_ids: [],
		requires_svg_pipeline: !0
	},
	{
		id: "theme",
		always_available: !1,
		any_capability_ids: [],
		requires_svg_pipeline: !0
	},
	{
		id: "version",
		always_available: !0,
		any_capability_ids: [],
		requires_svg_pipeline: !1
	}
], sr = [
	{
		id: "deterministic",
		source: "svg-pipeline",
		constructor_service_id: null
	},
	{
		id: "host-callback",
		source: "constructor-service",
		constructor_service_id: "host-text-measurement"
	},
	{
		id: "native-fonts",
		source: "constructor-service",
		constructor_service_id: "native-font-context"
	}
], ar = [
	{
		id: "host-text-measurement",
		requires_svg_pipeline: !0,
		required_capability_id: null,
		provided_text_measurement_provider_ids: ["host-callback"],
		resource_limits: []
	},
	{
		id: "icon-registry",
		requires_svg_pipeline: !0,
		required_capability_id: null,
		provided_text_measurement_provider_ids: [],
		resource_limits: [
			{
				id: "max_icon_body_bytes",
				phase: "icon_registry_xml",
				unit: "bytes",
				description: "Maximum decoded SVG fragment bytes retained for one direct icon",
				value: 262144
			},
			{
				id: "max_icon_coordinate_magnitude",
				phase: "icon_registry_geometry",
				unit: "coordinate_units",
				description: "Maximum absolute view-box coordinate or positive dimension",
				value: 1e6
			},
			{
				id: "max_icon_id_rewrite_edits_per_body",
				phase: "icon_registry_xml",
				unit: "edits",
				description: "Maximum XML ID declaration and reference rewrites planned for one icon body",
				value: 16384
			},
			{
				id: "max_icon_pack_bytes",
				phase: "icon_registry_input",
				unit: "bytes",
				description: "Maximum encoded bytes admitted from one IconifyJSON pack",
				value: 16777216
			},
			{
				id: "max_icon_registry_alias_depth",
				phase: "icon_registry_alias",
				unit: "levels",
				description: "Maximum resolved alias parent-chain depth",
				value: 64
			},
			{
				id: "max_icon_registry_alias_edges",
				phase: "icon_registry_alias",
				unit: "edges",
				description: "Maximum parent edges inspected by alias resolution",
				value: 32768
			},
			{
				id: "max_icon_registry_alias_entries",
				phase: "icon_registry_alias",
				unit: "entries",
				description: "Maximum alias entries admitted by one registry",
				value: 32768
			},
			{
				id: "max_icon_registry_alias_fanout",
				phase: "icon_registry_alias",
				unit: "aliases",
				description: "Maximum aliases that may directly reference one parent",
				value: 1024
			},
			{
				id: "max_icon_registry_build_work_units",
				phase: "icon_registry_build",
				unit: "work_units",
				description: "Maximum deterministic parse, XML, and alias-resolution work",
				value: 4e6
			},
			{
				id: "max_icon_registry_entries",
				phase: "icon_registry_alias",
				unit: "entries",
				description: "Maximum resolved direct icon and alias entries published",
				value: 65536
			},
			{
				id: "max_icon_registry_icon_entries",
				phase: "icon_registry_parse",
				unit: "entries",
				description: "Maximum direct icon entries admitted by one registry",
				value: 32768
			},
			{
				id: "max_icon_registry_input_bytes",
				phase: "icon_registry_input",
				unit: "bytes",
				description: "Maximum aggregate encoded bytes admitted by one registry",
				value: 33554432
			},
			{
				id: "max_icon_registry_json_depth",
				phase: "icon_registry_parse",
				unit: "levels",
				description: "Maximum JSON nesting depth inspected while ingesting packs",
				value: 32
			},
			{
				id: "max_icon_registry_json_key_bytes",
				phase: "icon_registry_parse",
				unit: "bytes",
				description: "Maximum decoded bytes in any IconifyJSON object key, including unknown extensions",
				value: 1024
			},
			{
				id: "max_icon_registry_json_members",
				phase: "icon_registry_parse",
				unit: "members",
				description: "Maximum aggregate JSON map members and sequence items inspected",
				value: 1e6
			},
			{
				id: "max_icon_registry_name_bytes",
				phase: "icon_registry_parse",
				unit: "bytes",
				description: "Maximum admitted Iconify icon or alias name bytes",
				value: 128
			},
			{
				id: "max_icon_registry_packs",
				phase: "icon_registry_input",
				unit: "packs",
				description: "Maximum IconifyJSON packs admitted by one immutable registry",
				value: 16
			},
			{
				id: "max_icon_registry_prefix_bytes",
				phase: "icon_registry_parse",
				unit: "bytes",
				description: "Maximum admitted Iconify prefix or registration-name bytes",
				value: 64
			},
			{
				id: "max_icon_registry_retained_body_bytes",
				phase: "icon_registry_retain",
				unit: "bytes",
				description: "Maximum aggregate decoded direct-icon SVG body bytes retained",
				value: 33554432
			},
			{
				id: "max_icon_registry_retained_xml_plan_bytes",
				phase: "icon_registry_retain",
				unit: "bytes",
				description: "Maximum aggregate retained XML rewrite and defs-plan bytes",
				value: 16777216
			},
			{
				id: "max_icon_xml_depth_per_body",
				phase: "icon_registry_xml",
				unit: "levels",
				description: "Maximum XML element nesting depth in one direct icon fragment",
				value: 32
			},
			{
				id: "max_icon_xml_elements_per_body",
				phase: "icon_registry_xml",
				unit: "elements",
				description: "Maximum XML elements in one direct icon SVG fragment",
				value: 4096
			}
		]
	},
	{
		id: "native-font-context",
		requires_svg_pipeline: !0,
		required_capability_id: "native-fonts",
		provided_text_measurement_provider_ids: ["native-fonts"],
		resource_limits: []
	}
], or = [
	{
		id: "android-jni",
		payload_schema_ids: ["binding-result", "operation-metadata"],
		constructor_service_candidate_ids: ["host-text-measurement", "icon-registry"]
	},
	{
		id: "native-c",
		payload_schema_ids: ["binding-result", "operation-metadata"],
		constructor_service_candidate_ids: [
			"host-text-measurement",
			"icon-registry",
			"native-font-context"
		]
	},
	{
		id: "node",
		payload_schema_ids: ["binding-result", "operation-metadata"],
		constructor_service_candidate_ids: ["icon-registry"]
	},
	{
		id: "rust",
		payload_schema_ids: ["binding-result", "operation-metadata"],
		constructor_service_candidate_ids: [
			"host-text-measurement",
			"icon-registry",
			"native-font-context"
		]
	},
	{
		id: "typst",
		payload_schema_ids: [],
		constructor_service_candidate_ids: []
	},
	{
		id: "uniffi",
		payload_schema_ids: ["binding-result", "operation-metadata"],
		constructor_service_candidate_ids: ["host-text-measurement", "icon-registry"]
	},
	{
		id: "wasi",
		payload_schema_ids: ["binding-result", "operation-metadata"],
		constructor_service_candidate_ids: ["native-font-context"]
	},
	{
		id: "web",
		payload_schema_ids: ["binding-result"],
		constructor_service_candidate_ids: ["host-text-measurement", "icon-registry"]
	}
], cr = [
	{
		id: "analysis-facts-json",
		maturity: "stable",
		capability: "analysis",
		output: null,
		compiled_prerequisites: [],
		input_kind: "mermaid-source",
		media_type: "application/json",
		requires_uri: !1
	},
	{
		id: "analysis-json",
		maturity: "stable",
		capability: "analysis",
		output: null,
		compiled_prerequisites: [],
		input_kind: "mermaid-source",
		media_type: "application/json",
		requires_uri: !1
	},
	{
		id: "ascii",
		maturity: "stable",
		capability: "ascii",
		output: "ascii",
		compiled_prerequisites: [],
		input_kind: "mermaid-source",
		media_type: "text/plain; charset=utf-8",
		requires_uri: !1
	},
	{
		id: "describe-theme-support-json",
		maturity: "alpha",
		capability: "svg",
		output: null,
		compiled_prerequisites: [],
		input_kind: "theme-support-query-json",
		media_type: "application/json",
		requires_uri: !1
	},
	{
		id: "document-analysis-facts-json",
		maturity: "stable",
		capability: "analysis",
		output: null,
		compiled_prerequisites: [],
		input_kind: "mermaid-source",
		media_type: "application/json",
		requires_uri: !0
	},
	{
		id: "document-analysis-json",
		maturity: "stable",
		capability: "analysis",
		output: null,
		compiled_prerequisites: [],
		input_kind: "mermaid-source",
		media_type: "application/json",
		requires_uri: !0
	},
	{
		id: "edge-geometry-json",
		maturity: "stable",
		capability: "svg",
		output: null,
		compiled_prerequisites: [],
		input_kind: "mermaid-source",
		media_type: "application/json",
		requires_uri: !1
	},
	{
		id: "export-theme-preset-json",
		maturity: "alpha",
		capability: "svg",
		output: null,
		compiled_prerequisites: [],
		input_kind: "theme-preset-id",
		media_type: "application/json",
		requires_uri: !1
	},
	{
		id: "layout-json",
		maturity: "stable",
		capability: "svg",
		output: null,
		compiled_prerequisites: [],
		input_kind: "mermaid-source",
		media_type: "application/json",
		requires_uri: !1
	},
	{
		id: "materialize-theme-json",
		maturity: "alpha",
		capability: "svg",
		output: null,
		compiled_prerequisites: [],
		input_kind: "theme-design-json",
		media_type: "application/json",
		requires_uri: !1
	},
	{
		id: "semantic-json",
		maturity: "stable",
		capability: null,
		output: null,
		compiled_prerequisites: [],
		input_kind: "mermaid-source",
		media_type: "application/json",
		requires_uri: !1
	},
	{
		id: "svg",
		maturity: "stable",
		capability: "svg",
		output: "svg",
		compiled_prerequisites: [],
		input_kind: "mermaid-source",
		media_type: "image/svg+xml",
		requires_uri: !1
	},
	{
		id: "svg-plan-json",
		maturity: "stable",
		capability: "svg",
		output: null,
		compiled_prerequisites: [],
		input_kind: "mermaid-source",
		media_type: "application/json",
		requires_uri: !1
	},
	{
		id: "validation-json",
		maturity: "stable",
		capability: "analysis",
		output: null,
		compiled_prerequisites: [],
		input_kind: "mermaid-source",
		media_type: "application/json",
		requires_uri: !1
	}
], dr = Object.freeze([
	"interactive",
	"constrained",
	"trusted-native",
	"unbounded-for-trusted-input"
]);
new Set(dr);
Object.freeze({
	interactive: /* @__PURE__ */ new Set(["interactive", "constrained"]),
	constrained: /* @__PURE__ */ new Set(["constrained"]),
	"trusted-native": /* @__PURE__ */ new Set([
		"interactive",
		"constrained",
		"trusted-native"
	]),
	"unbounded-for-trusted-input": /* @__PURE__ */ new Set([
		"interactive",
		"constrained",
		"trusted-native",
		"unbounded-for-trusted-input"
	])
});
const ur = Object.freeze([
	"max_source_bytes",
	"max_model_items",
	"max_model_text_bytes",
	"max_model_nesting_depth",
	"max_options_json_bytes",
	"max_layout_work_units",
	"max_prepared_text_retained_bytes",
	"max_svg_bytes",
	"max_svg_elements",
	"svg_backend_tree_nodes",
	"svg_backend_tree_depth",
	"max_geometry_json_bytes",
	"max_document_diagrams",
	"max_ascii_grid_cells",
	"max_ascii_layout_work_units",
	"max_ascii_document_cells",
	"max_ascii_output_bytes",
	"max_ascii_grapheme_bytes",
	"max_ascii_nesting_depth"
]);
new Set(ur);
Object.freeze({
	max_source_bytes: Object.freeze({
		id: "max_source_bytes",
		phase: "source",
		overridable: !0,
		minimumValue: 1
	}),
	max_model_items: Object.freeze({
		id: "max_model_items",
		phase: "layout_model",
		overridable: !0,
		minimumValue: 1
	}),
	max_model_text_bytes: Object.freeze({
		id: "max_model_text_bytes",
		phase: "layout_model",
		overridable: !0,
		minimumValue: 1
	}),
	max_model_nesting_depth: Object.freeze({
		id: "max_model_nesting_depth",
		phase: "layout_model",
		overridable: !0,
		minimumValue: 1
	}),
	max_options_json_bytes: Object.freeze({
		id: "max_options_json_bytes",
		phase: "options-json-preflight",
		overridable: !1,
		minimumValue: 1
	}),
	max_layout_work_units: Object.freeze({
		id: "max_layout_work_units",
		phase: "layout_model",
		overridable: !0,
		minimumValue: 1
	}),
	max_prepared_text_retained_bytes: Object.freeze({
		id: "max_prepared_text_retained_bytes",
		phase: "layout_model",
		overridable: !0,
		minimumValue: 1
	}),
	max_svg_bytes: Object.freeze({
		id: "max_svg_bytes",
		phase: "svg_output",
		overridable: !0,
		minimumValue: 1
	}),
	max_svg_elements: Object.freeze({
		id: "max_svg_elements",
		phase: "svg_postprocess",
		overridable: !0,
		minimumValue: 1
	}),
	svg_backend_tree_nodes: Object.freeze({
		id: "svg_backend_tree_nodes",
		phase: "svg_postprocess",
		overridable: !1,
		minimumValue: 1
	}),
	svg_backend_tree_depth: Object.freeze({
		id: "svg_backend_tree_depth",
		phase: "svg_postprocess",
		overridable: !1,
		minimumValue: 1
	}),
	max_geometry_json_bytes: Object.freeze({
		id: "max_geometry_json_bytes",
		phase: "geometry_output",
		overridable: !0,
		minimumValue: 1
	}),
	max_document_diagrams: Object.freeze({
		id: "max_document_diagrams",
		phase: "document_scan",
		overridable: !0,
		minimumValue: 0
	}),
	max_ascii_grid_cells: Object.freeze({
		id: "max_ascii_grid_cells",
		phase: "ascii_layout",
		overridable: !0,
		minimumValue: 1
	}),
	max_ascii_layout_work_units: Object.freeze({
		id: "max_ascii_layout_work_units",
		phase: "ascii_layout_work",
		overridable: !0,
		minimumValue: 1
	}),
	max_ascii_document_cells: Object.freeze({
		id: "max_ascii_document_cells",
		phase: "ascii_document",
		overridable: !0,
		minimumValue: 1
	}),
	max_ascii_output_bytes: Object.freeze({
		id: "max_ascii_output_bytes",
		phase: "ascii_output",
		overridable: !0,
		minimumValue: 1
	}),
	max_ascii_grapheme_bytes: Object.freeze({
		id: "max_ascii_grapheme_bytes",
		phase: "ascii_grapheme",
		overridable: !0,
		minimumValue: 1
	}),
	max_ascii_nesting_depth: Object.freeze({
		id: "max_ascii_nesting_depth",
		phase: "ascii_nesting",
		overridable: !0,
		minimumValue: 1
	})
});
const lr = Object.freeze([
	"max_source_bytes",
	"max_model_items",
	"max_model_text_bytes",
	"max_model_nesting_depth",
	"max_layout_work_units",
	"max_prepared_text_retained_bytes",
	"max_svg_bytes",
	"max_svg_elements",
	"max_geometry_json_bytes",
	"max_document_diagrams",
	"max_ascii_grid_cells",
	"max_ascii_layout_work_units",
	"max_ascii_document_cells",
	"max_ascii_output_bytes",
	"max_ascii_grapheme_bytes",
	"max_ascii_nesting_depth"
]);
new Set(lr);
const mr = [
	"architecture",
	"block",
	"c4",
	"class",
	"cynefin",
	"er",
	"eventmodeling",
	"flowchart",
	"gantt",
	"gitgraph",
	"info",
	"ishikawa",
	"journey",
	"kanban",
	"mindmap",
	"packet",
	"pie",
	"quadrantchart",
	"radar",
	"railroad",
	"railroadAbnf",
	"railroadEbnf",
	"railroadPeg",
	"requirement",
	"sankey",
	"sequence",
	"state",
	"swimlane",
	"timeline",
	"treeView",
	"treemap",
	"venn",
	"wardley",
	"xychart",
	"zenuml",
	"agentflow",
	"usecase"
], hr = [
	"default",
	"base",
	"dark",
	"forest",
	"neutral",
	"neo",
	"neo-dark",
	"redux",
	"redux-dark",
	"redux-color",
	"redux-dark-color"
], pr = [
	"agentflow",
	"architecture",
	"block",
	"c4",
	"class",
	"er",
	"flowchart",
	"gantt",
	"gitgraph",
	"journey",
	"kanban",
	"mindmap",
	"packet",
	"pie",
	"requirement",
	"sequence",
	"state",
	"swimlane",
	"timeline",
	"treeView",
	"usecase",
	"xychart",
	"zenuml"
];
function ct(e) {
	return hr.includes(e);
}
function dt(e) {
	return mr.includes(e);
}
function ut(e) {
	return e != null && dt(e) ? e : null;
}
function fr(e) {
	return pr.includes(e);
}
const _r = nt(xr), gr = new Map(nr.map((e) => [e.id, e])), wr = new Map(ir.map((e) => [e.id, e])), lt = new RegExp(tr), mt = new RegExp(rr), yr = new Map(ot.map((e) => [e.id, e])), ht = new Map(ar.map((e) => [e.id, e])), Ie = or.find((e) => e.id === "web");
if (Ie === void 0) throw new Error("Generated binding contract is missing the Web transport exposure.");
const Sr = new Map(cr.map((e) => [e.id, e])), Ve = new Map(Ie.payload_schema_ids.map((e) => {
	const t = at.find((r) => r.id === e);
	if (t === void 0) throw new Error(`Generated Web payload schema ${e} has no typed schema contract.`);
	return [e, t.version];
})), br = new Set(Ie.constructor_service_candidate_ids), pe = new Map(sr.map((e) => [e.id, e]));
function I() {
	return Zt(_r);
}
function vr(e) {
	const t = I();
	return t.wasmModule ? Promise.resolve(t.wasmModule) : (t.initPromise || (t.initPromise = Mr(t, e).catch((r) => {
		throw t.initPromise = null, r;
	})), t.initPromise);
}
async function Mr(e, t) {
	const r = typeof t == "function" ? t : t?.loader, i = typeof t == "function" ? void 0 : t?.wasm, n = r ? await r() : await e.defaultLoader();
	i === void 0 ? await n.default() : await n.default({ module_or_path: i }), gt(n);
	const s = e.requiredWasmExports.filter((o) => typeof n[o] != "function");
	if (s.length > 0) throw new Error(`Merman WASM is missing required exports: ${s.join(", ")}. Rebuild the matching browser package.`);
	return e.wasmModule = n, n;
}
async function xr() {
	throw new Error("The shared @mermanjs/web implementation has no WASM artifact. Import one browser package entry such as @mermanjs/web, @mermanjs/web-render, @mermanjs/web-analysis, @mermanjs/web-editor, or @mermanjs/web-ascii.");
}
function _() {
	const e = I();
	if (!e.wasmModule) throw new Error("Merman WASM is not initialized. Call initMerman() first.");
	return e.wasmModule;
}
function Ar() {
	return I().wasmModule !== null;
}
const J = Object.freeze({
	status: "unavailable",
	validity: "unknown",
	diagramType: null,
	syntaxId: null,
	effectiveLayoutId: null
});
function pt() {
	const e = I();
	return e.runtimeCatalogCache ?? (e.runtimeCatalogCache = kr(_().runtimeCatalog())), b(e.runtimeCatalogCache);
}
function Er() {
	const e = I();
	return e.themeCatalogCache ?? (e.themeCatalogCache = Pr(_().themeCatalog())), b(e.themeCatalogCache);
}
function Cr() {
	const e = I();
	return e.supportedDiagramsCache ?? (e.supportedDiagramsCache = _().supportedDiagrams().map((t) => ut(Y(t, "diagram type"))).filter((t) => t !== null)), [...e.supportedDiagramsCache];
}
function ft() {
	return Tr().map((e) => ({ ...e }));
}
function Tr() {
	const e = I();
	return e.diagramFamilyCapabilitiesCache ?? (e.diagramFamilyCapabilitiesCache = _().diagramFamilyCapabilities().map(Dr)), e.diagramFamilyCapabilitiesCache;
}
function Ir() {
	const e = I();
	return e.supportedThemesCache ?? (e.supportedThemesCache = _().supportedThemes().map(Rr)), [...e.supportedThemesCache];
}
function _t() {
	return gt(_());
}
function gt(e) {
	const t = V(e.transportApiVersion(), "Web transport API version", 1);
	if (t !== 11) throw new Error(`Merman Web transport API ${t} is incompatible with 11.`);
	return t;
}
function wt() {
	return _().packageVersion();
}
function p(e) {
	if (e !== void 0) return typeof e == "string" ? e : Te(e, "options");
}
function y(e) {
	if (e === null || typeof e != "object" || Array.isArray(e)) return !1;
	const t = Object.getPrototypeOf(e);
	return t === Object.prototype || t === null;
}
function Dr(e) {
	if (!e || typeof e != "object") throw new Error("Merman WASM returned an invalid diagram family capability.");
	if (typeof e.diagram_type != "string") throw new Error("Merman WASM returned an invalid diagram family capability.");
	const t = ze(e.metadata_id, "diagram metadata id");
	return {
		diagram_type: e.diagram_type,
		family_id: Y(e.family_id, "diagram family id"),
		metadata_id: t,
		has_detector: C(e.has_detector, "diagram detector capability"),
		has_semantic_parser: C(e.has_semantic_parser, "diagram semantic parser capability"),
		has_editor_parser: C(e.has_editor_parser, "diagram editor parser capability"),
		has_combined_parser: C(e.has_combined_parser, "diagram combined parser capability"),
		has_render_parser: C(e.has_render_parser, "diagram render parser capability"),
		has_header: C(e.has_header, "diagram header capability"),
		config_namespace: ze(e.config_namespace, "diagram config namespace")
	};
}
function Y(e, t) {
	if (typeof e == "string") return e;
	throw new Error(`Merman WASM returned an invalid ${t}.`);
}
function H(e, t) {
	const r = Y(e, t);
	if (r.length !== 0) return r;
	throw new Error(`Merman WASM returned an invalid ${t}.`);
}
function ze(e, t) {
	return e == null ? null : Y(e, t);
}
function Wr(e, t) {
	return e == null ? null : H(e, t);
}
function C(e, t) {
	if (typeof e == "boolean") return e;
	throw new Error(`Merman WASM returned an invalid ${t}.`);
}
function Rr(e) {
	if (ct(e)) return e;
	throw new Error(`Merman WASM returned unknown theme: ${e}`);
}
function kr(e) {
	if (!y(e) || e.schema_version !== 1) throw new Error("Merman WASM returned an unsupported runtime catalog schema.");
	M(e, [
		"capabilities",
		"metadata_ids",
		"options_schema_versions",
		"output_contracts",
		"package_version",
		"payload_schemas",
		"registry",
		"resources",
		"schema_version",
		"transport_api_version"
	], "Merman WASM runtime catalog");
	const t = V(e.transport_api_version, "runtime transport API version", 1);
	if (t !== _t()) throw new Error("Merman WASM runtime catalog transport API does not match the loaded module.");
	if (typeof e.package_version != "string" || e.package_version.length === 0 || e.package_version !== wt()) throw new Error("Merman WASM runtime catalog package version does not match the loaded module.");
	if (!y(e.registry)) throw new Error("Merman WASM returned an invalid runtime registry catalog.");
	M(e.registry, ["diagram_family_count", "diagram_families"], "Merman WASM runtime registry catalog");
	const r = V(e.registry.diagram_family_count, "runtime registry diagram family count", 0), i = e.registry.diagram_families;
	if (!Array.isArray(i) || i.some((d, l) => typeof d != "string" || !/^[a-z][A-Za-z0-9]*$/.test(d) || d === "error" || l > 0 && i[l - 1] >= d)) throw new Error("Merman WASM runtime registry diagram families must be sorted, unique logical IDs excluding error.");
	if (!y(e.resources)) throw new Error("Merman WASM returned an invalid runtime resource contract.");
	const n = ei(e.capabilities), s = yt(n), o = $r(e.metadata_ids, n), a = Object.prototype.hasOwnProperty.call(e, "option_group_ids") ? Or(e.option_group_ids, n, s) : [], c = Nr(e, n), m = oi(e.options_schema_versions, "runtime options schema versions");
	if (!m.includes(3)) throw new Error("Merman WASM runtime catalog does not advertise options schema v3.");
	return {
		...b(e),
		schema_version: 1,
		transport_api_version: t,
		package_version: e.package_version,
		options_schema_versions: m,
		payload_schemas: Yr(e.payload_schemas),
		metadata_ids: o,
		option_group_ids: a,
		constructor_service_ids: c.ids,
		constructor_service_contracts: c.contracts,
		capabilities: n,
		output_contracts: Kr(e.output_contracts, n.output_ids),
		registry: {
			...b(e.registry),
			diagram_family_count: r,
			diagram_families: [...i]
		},
		resources: ii(e.resources, new Set(n.operation_ids))
	};
}
function yt(e) {
	return e.capability_ids.includes("svg") || e.text_measurement !== null;
}
function $r(e, t) {
	const r = A(e, "runtime metadata IDs"), i = new Set(t.capability_ids);
	for (const n of r) {
		const s = gr.get(n);
		if (s?.required_capability_id !== null && s?.required_capability_id !== void 0 && !i.has(s.required_capability_id)) throw new Error(`Merman WASM runtime metadata ${n} requires capability ${s.required_capability_id}.`);
	}
	return r;
}
function Or(e, t, r) {
	const i = ai(e), n = new Set(t.capability_ids), s = ot.filter((o) => o.always_available || o.requires_svg_pipeline && r || o.any_capability_ids.some((a) => n.has(a))).map((o) => o.id).sort();
	if (!De(i.filter((o) => yr.has(o)), s)) throw new Error("Merman WASM runtime option group IDs do not match the artifact capability closure.");
	return i;
}
function Nr(e, t) {
	const r = Object.prototype.hasOwnProperty.call(e, "constructor_service_ids");
	if (r !== Object.prototype.hasOwnProperty.call(e, "constructor_service_contracts")) throw new Error("Merman WASM runtime constructor service IDs and contracts must appear together.");
	if (!r) return {
		ids: [],
		contracts: []
	};
	const i = A(e.constructor_service_ids, "runtime constructor service IDs"), n = yt(t);
	for (const o of i) {
		const a = ht.get(o);
		if (a !== void 0) {
			if (!br.has(o)) throw new Error(`Merman WASM advertises constructor service ${o}, which this Web facade cannot provide.`);
			if (a.requires_svg_pipeline && !n) throw new Error(`Merman WASM advertises constructor service ${o} without an SVG pipeline.`);
		}
	}
	const s = Gr(e.constructor_service_contracts);
	if (!De(i, s.map((o) => o.id))) throw new Error("Merman WASM runtime constructor service IDs and contracts must be in one-to-one correspondence.");
	return zr(s, t), {
		ids: i,
		contracts: s
	};
}
function Gr(e) {
	if (!Array.isArray(e)) throw new Error("Merman WASM returned invalid runtime constructor service contracts.");
	const t = e.map((i) => {
		if (!y(i)) throw new Error("Merman WASM returned an invalid runtime constructor service contract.");
		M(i, [
			"id",
			"provided_text_measurement_provider_ids",
			"resource_limits"
		], "Merman WASM runtime constructor service contract");
		const n = T(i.id, "runtime constructor service contract ID"), s = A(i.provided_text_measurement_provider_ids, `runtime constructor service ${n} text measurement provider IDs`);
		return {
			...b(i),
			id: n,
			provided_text_measurement_provider_ids: s,
			resource_limits: Vr(i.resource_limits, n)
		};
	}), r = t.map((i) => i.id);
	for (let i = 1; i < r.length; i += 1) if (r[i - 1] >= r[i]) throw new Error("Merman WASM runtime constructor service contracts must be sorted and unique by ID.");
	return t;
}
function Vr(e, t) {
	if (!Array.isArray(e)) throw new Error(`Merman WASM returned invalid runtime constructor service ${t} resource limits.`);
	const r = e.map((n) => {
		if (!y(n)) throw new Error(`Merman WASM returned an invalid runtime constructor service ${t} resource limit.`);
		M(n, [
			"id",
			"phase",
			"unit",
			"description",
			"value"
		], `Merman WASM runtime constructor service ${t} resource limit`);
		const s = X(n.id, `runtime constructor service ${t} resource limit ID`);
		if (typeof n.phase != "string" || n.phase.length === 0 || typeof n.unit != "string" || n.unit.length === 0 || typeof n.description != "string" || n.description.length === 0) throw new Error(`Merman WASM returned an invalid runtime constructor service ${t} resource limit.`);
		return {
			...b(n),
			id: s,
			phase: n.phase,
			unit: n.unit,
			description: n.description,
			value: V(n.value, `runtime constructor service ${t} resource limit value`, 0)
		};
	}), i = r.map((n) => n.id);
	for (let n = 1; n < i.length; n += 1) if (i[n - 1] >= i[n]) throw new Error(`Merman WASM runtime constructor service ${t} resource limits must be sorted and unique by ID.`);
	return r;
}
function zr(e, t) {
	const r = new Set(t.text_measurement?.provider_ids ?? []), i = new Map(e.map((s) => [s.id, s])), n = /* @__PURE__ */ new Map();
	for (const s of e) {
		const o = ht.get(s.id);
		if (o !== void 0 && !De(s.provided_text_measurement_provider_ids.filter((a) => pe.has(a)), [...o.provided_text_measurement_provider_ids])) throw new Error(`Merman WASM runtime constructor service ${s.id} does not match its known provider contract.`);
		for (const a of s.provided_text_measurement_provider_ids) {
			if (!r.has(a)) throw new Error(`Merman WASM runtime constructor service ${s.id} provides an unavailable text measurement provider.`);
			if (n.get(a) !== void 0) throw new Error(`Merman WASM runtime text measurement provider ${a} has multiple constructor service owners.`);
			n.set(a, s.id);
			const c = pe.get(a);
			if (c !== void 0 && (c.source !== "constructor-service" || c.constructor_service_id !== s.id)) throw new Error(`Merman WASM runtime text measurement provider ${a} has the wrong constructor service owner.`);
		}
	}
	for (const s of r) {
		const o = pe.get(s);
		if (o?.source !== "constructor-service") continue;
		const a = o.constructor_service_id, c = a === null ? void 0 : i.get(a);
		if (c === void 0 || !c.provided_text_measurement_provider_ids.includes(s)) throw new Error(`Merman WASM runtime text measurement provider ${s} is missing its constructor service owner.`);
	}
}
function Pr(e) {
	if (!y(e) || e.schema_version !== 1) throw new Error("Merman WASM returned an unsupported theme catalog schema.");
	if (M(e, [
		"known_capability_ids",
		"known_font_container_ids",
		"known_font_source_ids",
		"known_semantic_target_ids",
		"known_text_capability_ids",
		"known_variant_ids",
		"mermaid_theme_designs",
		"presets",
		"resource_limits",
		"schema_version",
		"structured_spec_available",
		"recipe_schema_version",
		"authoring_request_schema_version",
		"authoring_result_schema_version",
		"supported_output_ids"
	], "Merman WASM theme catalog"), !Array.isArray(e.presets) || !Array.isArray(e.resource_limits)) throw new Error("Merman WASM returned an invalid theme catalog.");
	const t = jr(e.presets), r = C(e.structured_spec_available, "theme structured spec availability"), i = (n) => {
		if (!r && e[n] === null) return null;
		if (!r) throw new Error(`Merman WASM returned a schema version for unavailable theme authoring: ${n}.`);
		return V(e[n], `theme ${n}`, 1);
	};
	return {
		...b(e),
		schema_version: 1,
		structured_spec_available: r,
		recipe_schema_version: i("recipe_schema_version"),
		authoring_request_schema_version: i("authoring_request_schema_version"),
		authoring_result_schema_version: i("authoring_result_schema_version"),
		supported_output_ids: A(e.supported_output_ids, "theme supported output IDs"),
		presets: t,
		mermaid_theme_designs: Br(e.mermaid_theme_designs),
		known_capability_ids: A(e.known_capability_ids, "known theme capability IDs"),
		known_text_capability_ids: A(e.known_text_capability_ids, "known theme text capability IDs"),
		known_font_container_ids: A(e.known_font_container_ids, "known theme font container IDs"),
		known_font_source_ids: A(e.known_font_source_ids, "known theme font source IDs"),
		known_semantic_target_ids: A(e.known_semantic_target_ids, "known theme semantic target IDs"),
		known_variant_ids: A(e.known_variant_ids, "known theme variant IDs"),
		resource_limits: Xr(e.resource_limits)
	};
}
function jr(e) {
	const t = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Set();
	return e.map((i) => {
		if (!y(i)) throw new Error("Merman WASM returned an invalid theme preset.");
		M(i, [
			"availability_reason_ids",
			"available",
			"supported_appearances",
			"default_appearance",
			"appearances",
			"display_name",
			"export_kind",
			"id",
			"license_expression",
			"maturity",
			"required_attribution"
		], "Merman WASM theme preset");
		const n = Ae(i.id, t, "preset"), s = C(i.available, `theme preset ${n} availability`), o = St(i.availability_reason_ids, `theme preset ${n} availability reason IDs`);
		if (s !== (o.length === 0)) throw new Error(`Merman WASM returned inconsistent availability for theme preset ${n}.`);
		const a = i.export_kind;
		if (a !== "design") throw new Error(`Merman WASM returned an invalid export kind for theme preset ${n}.`);
		const c = Lr(i.supported_appearances, `theme preset ${n} supported appearances`), m = re(i.default_appearance, `theme preset ${n} default appearance`);
		if (!c.includes(m) || !Array.isArray(i.appearances)) throw new Error(`Merman WASM returned inconsistent appearances for theme preset ${n}.`);
		const d = i.appearances.map((l) => Fr(l, n));
		for (const l of d) Ae(l.concrete_preset_id, r, "concrete preset");
		if (d.length !== c.length || d.some((l, u) => l.appearance !== c[u] || l.available !== s || l.availability_reason_ids.join("\0") !== o.join("\0"))) throw new Error(`Merman WASM returned inconsistent appearance availability for theme preset ${n}.`);
		return {
			...b(i),
			id: n,
			display_name: H(i.display_name, `theme preset ${n} display name`),
			supported_appearances: c,
			default_appearance: m,
			appearances: d,
			maturity: T(i.maturity, `theme preset ${n} maturity`),
			available: s,
			availability_reason_ids: o,
			license_expression: H(i.license_expression, `theme preset ${n} license expression`),
			required_attribution: Wr(i.required_attribution, `theme preset ${n} required attribution`),
			export_kind: a
		};
	});
}
function St(e, t) {
	if (!Array.isArray(e)) throw new Error(`Merman WASM returned invalid ${t}.`);
	const r = e.map((i) => {
		if (typeof i != "string" || !/^[a-z0-9][a-z0-9_.-]*$/.test(i)) throw new Error(`Merman WASM returned an invalid ${t}.`);
		return i;
	});
	if (r.some((i, n) => n > 0 && r[n - 1] >= i)) throw new Error(`Merman WASM ${t} must be sorted and unique.`);
	return r;
}
function re(e, t) {
	if (e !== "light" && e !== "dark") throw new Error(`Merman WASM returned an invalid ${t}.`);
	return e;
}
function Lr(e, t) {
	if (!Array.isArray(e) || e.length === 0) throw new Error(`Merman WASM returned invalid ${t}.`);
	const r = e.map((i) => re(i, t));
	if (new Set(r).size !== r.length) throw new Error(`Merman WASM returned duplicate ${t}.`);
	return r;
}
function Fr(e, t) {
	if (!y(e)) throw new Error(`Merman WASM returned an invalid appearance for theme preset ${t}.`);
	M(e, [
		"appearance",
		"concrete_preset_id",
		"available",
		"availability_reason_ids",
		"qualified_cells",
		"preview_colors",
		"family_designs",
		"application_notes"
	], `Merman WASM theme preset ${t} appearance`);
	const r = re(e.appearance, `theme preset ${t} appearance`), i = `${t} ${r}`, n = Ur(e.preview_colors, i), s = Jr(e.family_designs, i), o = qr(e.application_notes, i), a = Hr(e.qualified_cells, i);
	return {
		...b(e),
		appearance: r,
		concrete_preset_id: T(e.concrete_preset_id, `theme preset ${i} concrete preset ID`),
		available: C(e.available, `theme preset ${i} availability`),
		availability_reason_ids: St(e.availability_reason_ids, `theme preset ${i} availability reason IDs`),
		preview_colors: n,
		family_designs: s,
		application_notes: o,
		qualified_cells: a
	};
}
function Br(e) {
	if (!Array.isArray(e)) throw new Error("Merman WASM returned invalid Mermaid theme designs.");
	const t = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Set();
	return e.map((i) => {
		if (!y(i)) throw new Error("Merman WASM returned an invalid Mermaid theme design.");
		M(i, [
			"id",
			"display_name",
			"default_appearance",
			"appearances"
		], "Merman WASM Mermaid theme design");
		const n = Ae(i.id, t, "Mermaid design"), s = re(i.default_appearance, `Mermaid theme ${n} default appearance`);
		if (!Array.isArray(i.appearances) || i.appearances.length === 0) throw new Error(`Merman WASM returned invalid appearances for Mermaid theme ${n}.`);
		const o = i.appearances.map((a) => {
			if (!y(a) || typeof a.theme_id != "string" || !ct(a.theme_id)) throw new Error(`Merman WASM returned an invalid upstream ID for Mermaid theme ${n}.`);
			if (r.has(a.theme_id)) throw new Error("Merman WASM returned duplicate Mermaid theme IDs.");
			return r.add(a.theme_id), {
				...b(a),
				appearance: re(a.appearance, `Mermaid theme ${n} appearance`),
				theme_id: a.theme_id
			};
		});
		if (!o.some((a) => a.appearance === s && a.theme_id === n) || new Set(o.map((a) => a.appearance)).size !== o.length) throw new Error(`Merman WASM returned inconsistent appearances for Mermaid theme ${n}.`);
		return {
			...b(i),
			id: n,
			display_name: H(i.display_name, `Mermaid theme ${n} display name`),
			default_appearance: s,
			appearances: o
		};
	});
}
function Ur(e, t) {
	if (e === void 0) return [];
	if (!Array.isArray(e)) throw new Error(`Merman WASM returned invalid preview colors for theme preset ${t}.`);
	return e.map((r) => H(r, `theme preset ${t} preview color`));
}
function Jr(e, t) {
	if (e === void 0) return [];
	if (!Array.isArray(e)) throw new Error(`Merman WASM returned invalid family designs for theme preset ${t}.`);
	let r;
	return e.map((i) => {
		if (!y(i)) throw new Error(`Merman WASM returned an invalid family design for theme preset ${t}.`);
		const n = T(i.family_id, `theme preset ${t} family design ID`), s = X(i.treatment, `theme preset ${t} family design treatment`);
		if (r !== void 0 && r >= n) throw new Error(`Theme preset ${t} family designs must be sorted and unique.`);
		return r = n, {
			family_id: n,
			treatment: s
		};
	});
}
function qr(e, t) {
	if (e === void 0) return [];
	if (!Array.isArray(e)) throw new Error(`Merman WASM returned invalid application notes for theme preset ${t}.`);
	return e.map((r) => {
		const i = `theme preset ${t} application note`;
		if (!y(r)) throw new Error(`Merman WASM returned an invalid ${i}.`);
		const n = r.recommended_config;
		if (n != null && !y(n)) throw new Error(`Merman WASM returned an invalid ${i} recommended config.`);
		return {
			id: T(r.id, `${i} ID`),
			family_id: T(r.family_id, `${i} family ID`),
			message: H(r.message, `${i} message`),
			recommended_config: n == null ? null : xe(n, `${i} recommended config`)
		};
	});
}
function xe(e, t) {
	if (e === null || typeof e == "string" || typeof e == "boolean" || typeof e == "number" && Number.isFinite(e)) return e;
	if (Array.isArray(e)) return e.map((r) => xe(r, t));
	if (y(e)) return Object.fromEntries(Object.entries(e).map(([r, i]) => [r, xe(i, t)]));
	throw new Error(`Merman WASM returned a non-JSON value in ${t}.`);
}
function Hr(e, t) {
	if (!Array.isArray(e)) throw new Error(`Merman WASM returned invalid qualified cells for theme preset ${t}.`);
	const r = /* @__PURE__ */ new Set();
	let i;
	return e.map((n) => {
		if (!y(n)) throw new Error(`Merman WASM returned an invalid qualified cell for theme preset ${t}.`);
		M(n, [
			"family_id",
			"output_id",
			"profile_id",
			"admission_status"
		], `Merman WASM theme preset ${t} qualified cell`);
		const s = T(n.family_id, `theme preset ${t} qualified family ID`), o = T(n.output_id, `theme preset ${t} qualified output ID`), a = T(n.profile_id, `theme preset ${t} qualified profile ID`), c = X(n.admission_status, `theme preset ${t} qualified admission status`), m = `${s}\0${o}\0${a}`;
		if (r.has(m)) throw new Error(`Merman WASM theme preset ${t} has duplicate qualified cells.`);
		if (i !== void 0 && i >= m) throw new Error(`Merman WASM theme preset ${t} qualified cells must be sorted.`);
		return r.add(m), i = m, {
			family_id: s,
			output_id: o,
			profile_id: a,
			admission_status: c
		};
	});
}
function Xr(e) {
	const t = e.map((r) => {
		if (!y(r)) throw new Error("Merman WASM returned an invalid theme resource limit.");
		M(r, [
			"description",
			"effective_value",
			"hard_cap",
			"id",
			"phase"
		], "Merman WASM theme resource limit");
		const i = X(r.id, "theme resource limit ID"), n = r.effective_value === null ? null : V(r.effective_value, `theme resource limit ${i} effective value`, 0), s = C(r.hard_cap, `theme resource limit ${i} hard-cap flag`);
		return {
			id: i,
			phase: X(r.phase, `theme resource limit ${i} phase`),
			description: Y(r.description, `theme resource limit ${i} description`),
			effective_value: n,
			hard_cap: s
		};
	});
	for (let r = 1; r < t.length; r += 1) if (t[r - 1].id >= t[r].id) throw new Error("Merman WASM theme resource limit IDs must be sorted and unique.");
	return t;
}
function Ae(e, t, r) {
	const i = T(e, `theme ${r} ID`);
	if (t.has(i)) throw new Error(`Merman WASM theme ${r} IDs must be unique.`);
	return t.add(i), i;
}
function Yr(e) {
	if (!Array.isArray(e)) throw new Error("Merman WASM returned invalid runtime payload schemas.");
	const t = e.map((i) => {
		if (!y(i)) throw new Error("Merman WASM returned an invalid runtime payload schema.");
		return M(i, ["id", "version"], "Merman WASM runtime payload schema"), {
			...b(i),
			id: T(i.id, "runtime payload schema IDs"),
			version: V(i.version, "runtime payload schema version", 1)
		};
	});
	for (let i = 1; i < t.length; i += 1) if (t[i - 1].id >= t[i].id) throw new Error("Merman WASM runtime payload schema IDs must be sorted and unique.");
	const r = t.filter((i) => at.some((n) => n.id === i.id));
	if (r.length !== Ve.size || r.some((i) => Ve.get(i.id) !== i.version)) throw new Error("Merman WASM runtime payload schemas do not match the Web transport contract.");
	return t;
}
function Kr(e, t) {
	if (!Array.isArray(e)) throw new Error("Merman WASM returned invalid runtime output contracts.");
	const r = e.map((n) => {
		if (!y(n)) throw new Error("Merman WASM returned an invalid runtime output contract.");
		M(n, [
			"id",
			"media_type",
			"system_fonts",
			"embedded_images"
		], "Merman WASM runtime output contract");
		const s = T(n.id, "runtime output contract IDs"), o = Y(n.media_type, "runtime output media type");
		if (o.length === 0) throw new Error("Merman WASM returned an empty runtime output media type.");
		return {
			...b(n),
			id: s,
			media_type: o,
			system_fonts: Zr(n.system_fonts),
			embedded_images: Qr(n.embedded_images)
		};
	}), i = r.map((n) => n.id);
	for (let n = 1; n < i.length; n += 1) if (i[n - 1] >= i[n]) throw new Error("Merman WASM runtime output contract IDs must be sorted and unique.");
	if (i.length !== t.length || i.some((n, s) => n !== t[s])) throw new Error("Merman WASM runtime output contracts do not match runtime output IDs.");
	return r;
}
function Zr(e) {
	if (e === null) return null;
	if (!y(e)) throw new Error("Merman WASM returned an invalid runtime system-font contract.");
	return M(e, [
		"source_id",
		"discovery",
		"cache_scope",
		"host_dependent",
		"caller_configurable",
		"resource_bounded"
	], "Merman WASM runtime system-font contract"), {
		...b(e),
		source_id: T(e.source_id, "runtime font source ID"),
		discovery: T(e.discovery, "runtime font discovery ID"),
		cache_scope: T(e.cache_scope, "runtime font cache-scope ID"),
		host_dependent: C(e.host_dependent, "runtime font host dependence"),
		caller_configurable: C(e.caller_configurable, "runtime font configurability"),
		resource_bounded: C(e.resource_bounded, "runtime font resource bound")
	};
}
function Qr(e) {
	if (e === null) return null;
	if (!y(e)) throw new Error("Merman WASM returned an invalid runtime embedded-image contract.");
	if (M(e, [
		"source_ids",
		"filesystem_access",
		"network_access",
		"caller_configurable",
		"limits"
	], "Merman WASM runtime embedded-image contract"), !y(e.limits)) throw new Error("Merman WASM returned invalid runtime embedded-image limits.");
	const t = e.limits;
	M(t, [
		"max_bytes_per_image",
		"max_total_bytes",
		"max_pixels_per_image",
		"max_total_pixels"
	], "Merman WASM runtime embedded-image limits");
	const r = (n) => {
		const s = t[n];
		return s === null ? null : V(s, `runtime embedded-image ${n}`, 1);
	}, i = {
		max_bytes_per_image: r("max_bytes_per_image"),
		max_total_bytes: r("max_total_bytes"),
		max_pixels_per_image: r("max_pixels_per_image"),
		max_total_pixels: r("max_total_pixels")
	};
	return {
		...b(e),
		source_ids: A(e.source_ids, "runtime embedded-image source IDs"),
		filesystem_access: C(e.filesystem_access, "runtime embedded-image filesystem access"),
		network_access: C(e.network_access, "runtime embedded-image network access"),
		caller_configurable: C(e.caller_configurable, "runtime embedded-image configurability"),
		limits: {
			...b(t),
			...i
		}
	};
}
function ei(e) {
	if (!y(e)) throw new Error("Merman WASM returned an invalid runtime capability report.");
	M(e, [
		"capability_ids",
		"output_ids",
		"operation_ids",
		"system_adapter_ids",
		"text_measurement"
	], "Merman WASM runtime capability report");
	const t = A(e.capability_ids, "runtime capability IDs"), r = new Set(t), i = A(e.operation_ids, "runtime binding operation IDs"), n = A(e.output_ids, "runtime output IDs"), s = A(e.system_adapter_ids, "system adapter IDs");
	for (const a of s) if (!r.has(a)) throw new Error(`Merman WASM system adapter ${a} is absent from runtime capability IDs.`);
	if (s.length !== 0) throw new Error("Merman browser WASM must not expose native system adapters.");
	ti(t);
	const o = ni(e.text_measurement);
	if (r.has("svg") && o === null) throw new Error("Merman WASM text measurement must be present when SVG is available.");
	return ri(i, r, new Set(n)), {
		...b(e),
		capability_ids: t,
		output_ids: n,
		operation_ids: i,
		system_adapter_ids: s,
		text_measurement: o
	};
}
function ti(e) {
	const t = new Set(e);
	for (const r of e) {
		const i = wr.get(r);
		if (i !== void 0) {
			for (const n of i.implication_ids) if (!t.has(n)) throw new Error(`Merman WASM runtime capability ${r} is missing implied capability ${n}.`);
		}
	}
}
function ri(e, t, r) {
	for (const i of e) {
		const n = Sr.get(i);
		if (n !== void 0) {
			if (n.capability !== null && !t.has(n.capability)) throw new Error(`Merman WASM runtime operation ${i} is missing capability ${n.capability}.`);
			if (n.output !== null && !r.has(n.output)) throw new Error(`Merman WASM runtime operation ${i} is missing output ${n.output}.`);
		}
	}
}
function ii(e, t) {
	if (M(e, [
		"general_binding_default_profile",
		"cli_default_profile",
		"limits",
		"profiles"
	], "Merman WASM runtime resource contract"), typeof e.general_binding_default_profile != "string" || e.general_binding_default_profile.length === 0 || typeof e.cli_default_profile != "string" || e.cli_default_profile.length === 0 || !Array.isArray(e.limits) || !Array.isArray(e.profiles)) throw new Error("Merman WASM returned an invalid runtime resource contract.");
	const r = e.limits.map((a) => {
		if (!y(a)) throw new Error("Merman WASM returned an invalid runtime resource limit.");
		if (M(a, [
			"id",
			"phase",
			"description",
			"overridable",
			"hard_cap",
			"minimum_value",
			"operation_ids"
		], "Merman WASM runtime resource limit"), typeof a.id != "string" || !mt.test(a.id) || typeof a.phase != "string" || typeof a.description != "string" || typeof a.overridable != "boolean" || typeof a.hard_cap != "boolean" || typeof a.minimum_value != "number" || !We(a.minimum_value) || a.minimum_value < 0) throw new Error("Merman WASM returned an invalid runtime resource limit.");
		if (a.hard_cap && a.overridable) throw new Error("Merman WASM runtime hard resource limits cannot be overridable.");
		const c = A(a.operation_ids, `runtime resource limit ${a.id} operation IDs`);
		if (c.some((m) => !t.has(m))) throw new Error("Merman WASM runtime resource limit names an unavailable operation.");
		return {
			...b(a),
			id: a.id,
			phase: a.phase,
			description: a.description,
			overridable: a.overridable,
			hard_cap: a.hard_cap,
			minimum_value: a.minimum_value,
			operation_ids: c
		};
	}), i = e.profiles.map((a) => {
		if (!y(a)) throw new Error("Merman WASM returned an invalid runtime resource profile.");
		if (M(a, [
			"id",
			"purpose",
			"trust_assumption",
			"recommended_binding_default",
			"limits"
		], "Merman WASM runtime resource profile"), typeof a.id != "string" || !lt.test(a.id) || typeof a.purpose != "string" || typeof a.trust_assumption != "string" || typeof a.recommended_binding_default != "boolean" || !(y(a.limits) || a.limits instanceof Map)) throw new Error("Merman WASM returned an invalid runtime resource profile.");
		const c = new Map(si(a.limits, `resource profile ${a.id} limits`));
		if (c.size !== r.length || r.some((d) => !c.has(d.id))) throw new Error("Merman WASM runtime resource profile does not cover the declared limits.");
		const m = {};
		for (const d of r) {
			const l = c.get(d.id);
			if (m[d.id] = l == null ? null : V(l, `resource profile limit ${d.id}`, d.minimum_value), d.hard_cap && m[d.id] === null) throw new Error("Merman WASM runtime resource profile removed a finite hard cap.");
		}
		return {
			...b(a),
			id: a.id,
			purpose: a.purpose,
			trust_assumption: a.trust_assumption,
			recommended_binding_default: a.recommended_binding_default,
			limits: m
		};
	}), n = /* @__PURE__ */ new Map();
	for (const a of i) {
		if (n.has(a.id)) throw new Error("Merman WASM runtime resource profile IDs must be unique.");
		n.set(a.id, a);
	}
	const s = n.get(e.general_binding_default_profile);
	if (!s || !n.has(e.cli_default_profile)) throw new Error("Merman WASM runtime resource defaults name unknown profiles.");
	const o = i.filter((a) => a.recommended_binding_default);
	if (o.length !== 1 || o[0]?.id !== s.id) throw new Error("Merman WASM runtime resources must recommend exactly the binding default profile.");
	return {
		...b(e),
		general_binding_default_profile: e.general_binding_default_profile,
		cli_default_profile: e.cli_default_profile,
		limits: r,
		profiles: i
	};
}
function b(e) {
	return JSON.parse(JSON.stringify(e));
}
function ni(e) {
	if (e == null) return null;
	if (!y(e)) throw new Error("Merman WASM returned invalid text measurement capabilities.");
	if (M(e, ["protocol_version", "provider_ids"], "Merman WASM text measurement capabilities"), typeof e.protocol_version != "number" || !We(e.protocol_version) || e.protocol_version !== 1) throw new Error("Merman WASM returned an unsupported text measurement protocol.");
	const t = A(e.provider_ids, "text measurement provider IDs");
	if (!t.includes("deterministic")) throw new Error("Merman WASM text measurement must include deterministic support.");
	return {
		...b(e),
		protocol_version: e.protocol_version,
		provider_ids: t
	};
}
function si(e, t) {
	const r = e instanceof Map ? [...e.entries()] : y(e) ? Object.entries(e) : null;
	if (r === null || r.some(([i]) => typeof i != "string" || i.length === 0)) throw new Error(`Merman WASM returned invalid ${t}.`);
	return r;
}
function A(e, t) {
	if (!Array.isArray(e)) throw new Error(`Merman WASM returned invalid ${t}.`);
	const r = e.map((i) => T(i, t));
	for (let i = 1; i < r.length; i += 1) if (r[i - 1] >= r[i]) throw new Error(`Merman WASM ${t} must be sorted and unique.`);
	return r;
}
function ai(e) {
	if (!Array.isArray(e)) throw new Error("Merman WASM returned invalid runtime option group IDs.");
	const t = e.map((r) => X(r, "runtime option group ID"));
	for (let r = 1; r < t.length; r += 1) if (t[r - 1] >= t[r]) throw new Error("Merman WASM runtime option group IDs must be sorted and unique.");
	return t;
}
function oi(e, t) {
	if (!Array.isArray(e)) throw new Error(`Merman WASM returned invalid ${t}.`);
	const r = e.map((i) => V(i, t, 1));
	for (let i = 1; i < r.length; i += 1) if (r[i - 1] >= r[i]) throw new Error(`Merman WASM ${t} must be sorted and unique.`);
	return r;
}
function T(e, t) {
	if (typeof e == "string" && lt.test(e)) return e;
	throw new Error(`Merman WASM returned an invalid ${t}.`);
}
function X(e, t) {
	if (typeof e == "string" && mt.test(e)) return e;
	throw new Error(`Merman WASM returned an invalid ${t}.`);
}
function De(e, t) {
	return e.length === t.length && e.every((r, i) => r === t[i]);
}
function V(e, t, r) {
	if (typeof e == "number" && We(e) && e >= r) return e;
	throw new Error(`Merman WASM returned an invalid ${t}.`);
}
function We(e) {
	return Number.isInteger(e) && Math.abs(e) <= 0x1fffffffffffff;
}
function M(e, t, r) {
	const i = t.filter((n) => !Object.prototype.hasOwnProperty.call(e, n));
	if (i.length !== 0) throw new Error(`${r} is missing required fields: ${i.join(", ")}.`);
}
const Pe = /* @__PURE__ */ new WeakMap();
function bt(e, t) {
	const r = _(), i = p(t), n = r.analyze?.(e, i) ?? r.analyzeJson?.(e, i);
	if (!n) throw new Error("Merman analyze() is not available in this artifact.");
	return n;
}
function ci(e, t) {
	return bt(e, t);
}
function vt(e, t) {
	const r = _().analysisFacts;
	if (!r) throw new Error("Merman analysisFacts() is not available in this artifact.");
	return r(e, p(t));
}
function di(e, t) {
	try {
		const r = vt(e, t);
		if (!L(r) || r.version !== 3 || typeof r.valid != "boolean") return J;
		const i = r.diagrams;
		if (!Array.isArray(i) || i.length !== 1 || !L(i[0])) return J;
		const n = ui(i[0].appearance), s = n.state === "known" ? Object.freeze({
			...J,
			appearance: n
		}) : J, o = i[0].parse_disposition;
		if (o === "unavailable" || o !== "parsed" && o !== "recovered") return s;
		const a = i[0].syntax;
		if (!L(a)) return s;
		const c = a.diagram_type, m = a.effective_layout;
		if (typeof c != "string" || c.trim().length === 0 || typeof m != "string" || m.trim().length === 0) return s;
		const d = fi().get(c);
		return d == null ? s : Object.freeze({
			status: "available",
			validity: o === "parsed" ? "valid" : "recoverable-invalid",
			diagramType: d,
			syntaxId: c,
			effectiveLayoutId: m,
			...n.state === "known" ? { appearance: n } : {}
		});
	} catch {
		return J;
	}
}
function ui(e) {
	if (!L(e) || e.state !== "known") return Object.freeze({ state: "unknown" });
	const t = [];
	for (const r of [
		"theme",
		"font",
		"look"
	]) {
		const i = e[r];
		if (i === null) {
			t.push(null);
			continue;
		}
		if (!L(i) || typeof i.value != "string" || !L(i.construct_span) || !L(i.origin)) return Object.freeze({ state: "unknown" });
		const n = i.construct_span, s = i.origin;
		if (!Number.isSafeInteger(n.start) || !Number.isSafeInteger(n.end) || n.start < 0 || n.end < n.start || s.kind !== "frontmatter" && (s.kind !== "directive" || !Number.isSafeInteger(s.directive_index) || s.directive_index < 0)) return Object.freeze({ state: "unknown" });
		t.push(Object.freeze({
			value: i.value,
			origin: s.kind === "frontmatter" ? Object.freeze({ kind: "frontmatter" }) : Object.freeze({
				kind: "directive",
				directive_index: s.directive_index
			}),
			construct_span: Object.freeze({
				start: n.start,
				end: n.end
			})
		}));
	}
	return Object.freeze({
		state: "known",
		theme: t[0],
		font: t[1],
		look: t[2]
	});
}
function li(e, t, r) {
	if (typeof t != "string" || t.length === 0) throw new TypeError("analyzeDocument() requires a non-empty document URI.");
	const i = _().analyzeDocument;
	if (!i) throw new Error("Merman analyzeDocument() is not available in this artifact.");
	return i(e, t, p(r));
}
function mi(e, t, r) {
	if (typeof t != "string" || t.length === 0) throw new TypeError("analyzeDocumentFacts() requires a non-empty document URI.");
	const i = _().analyzeDocumentFacts;
	if (!i) throw new Error("Merman analyzeDocumentFacts() is not available in this artifact.");
	return i(e, t, p(r));
}
function hi(e, t) {
	return _().validate(e, p(t));
}
function pi() {
	const e = Mt();
	if (!e.lintRuleCatalog) {
		const t = _().lintRuleCatalog?.();
		if (!t) throw new Error("Merman lintRuleCatalog() is not available in this artifact.");
		e.lintRuleCatalog = _i(t);
	}
	return e.lintRuleCatalog.map((t) => ({
		...t,
		evidence: [...t.evidence],
		tags: [...t.tags ?? []]
	}));
}
function fi() {
	const e = Mt();
	if (e.diagramMetadataBySyntaxId) return e.diagramMetadataBySyntaxId;
	const t = /* @__PURE__ */ new Map();
	for (const r of ft()) {
		const i = r.diagram_type;
		t.has(i) ? t.set(i, null) : t.set(i, ut(r.metadata_id));
	}
	return e.diagramMetadataBySyntaxId = t, t;
}
function Mt() {
	const e = I();
	let t = Pe.get(e);
	return t || (t = {
		diagramMetadataBySyntaxId: null,
		lintRuleCatalog: null
	}, Pe.set(e, t)), t;
}
function _i(e) {
	if (!e || typeof e != "object") throw new Error("Merman WASM returned an invalid lint rule catalog response.");
	if (e.version !== 1) throw new Error(`Merman WASM returned unsupported lint rule catalog version: ${String(e.version)}.`);
	if (!Array.isArray(e.rules)) throw new Error("Merman WASM returned a lint rule catalog response without rules.");
	return e.rules.map(gi);
}
function gi(e) {
	if (!e || typeof e != "object") throw new Error("Merman WASM returned an invalid lint rule catalog entry.");
	return {
		id: je(e.id, "lint rule id"),
		description: je(e.description, "lint rule description"),
		evidence: yi(e.evidence, "lint rule evidence"),
		default_severity: Q(e.default_severity, [
			"error",
			"warning",
			"info",
			"hint"
		]),
		category: Q(e.category, [
			"parse",
			"semantic",
			"config",
			"resource",
			"compatibility",
			"layout",
			"render",
			"internal"
		]),
		tags: wi(e.tags),
		default_enabled: !!e.default_enabled,
		default_profile: Q(e.default_profile, [
			"core",
			"recommended",
			"strict"
		]),
		origin: Q(e.origin, [
			"mermaid_syntax",
			"mermaid_compatibility",
			"merman_authoring",
			"merman_resource_policy",
			"merman_internal"
		]),
		configurable: !!e.configurable,
		fixable: !!e.fixable
	};
}
function wi(e) {
	if (e === void 0) return [];
	if (!Array.isArray(e)) throw new Error("Merman WASM returned invalid lint rule tags.");
	return e.map((t) => Q(t, ["deprecated"]));
}
function L(e) {
	if (e === null || typeof e != "object" || Array.isArray(e)) return !1;
	const t = Object.getPrototypeOf(e);
	return t === Object.prototype || t === null;
}
function je(e, t) {
	if (typeof e == "string") return e;
	throw new Error(`Merman WASM returned an invalid ${t}.`);
}
function yi(e, t) {
	if (Array.isArray(e) && e.every((r) => typeof r == "string")) return [...e];
	throw new Error(`Merman WASM returned invalid ${t}.`);
}
function Q(e, t) {
	if (typeof e == "string" && t.includes(e)) return e;
	throw new Error(`Merman WASM returned an invalid lint rule catalog value: ${String(e)}`);
}
function Si(e = {}) {
	const t = I(), r = _().RenderSession;
	if (!r) throw new Error("Merman createRenderSession() is not available in this artifact.");
	return new bi(new r(Te(e.iconPacks ?? [], "icon packs")), t);
}
var bi = class {
	constructor(e, t) {
		this.runtimeState = t, this.activeCalls = 0, this.pendingFree = null, this.native = e;
	}
	renderSvg(e, t) {
		return this.withNative((r) => r.renderSvg(e, p(t)));
	}
	renderSvgResult(e, t) {
		return this.withNative((r) => r.renderSvgResult(e, p(t)));
	}
	layoutJson(e, t) {
		return this.withNative((r) => r.layoutJson(e, p(t)));
	}
	edgeGeometryJson(e, t) {
		return this.withNative((r) => r.edgeGeometryJson(e, p(t)));
	}
	renderSvgWithTextMeasurer(e, t, r) {
		return this.withNative((i) => i.renderSvgWithTextMeasurer(e, p(r), t));
	}
	renderSvgResultWithTextMeasurer(e, t, r) {
		return this.withNative((i) => i.renderSvgResultWithTextMeasurer(e, p(r), t));
	}
	layoutJsonWithTextMeasurer(e, t, r) {
		return this.withNative((i) => i.layoutJsonWithTextMeasurer(e, p(r), t));
	}
	edgeGeometryJsonWithTextMeasurer(e, t, r) {
		return this.withNative((i) => i.edgeGeometryJsonWithTextMeasurer(e, p(r), t));
	}
	dispose() {
		const e = this.native;
		e && (this.native = null, this.activeCalls > 0 ? this.pendingFree = e : G(this.runtimeState, () => e.free()));
	}
	withNative(e) {
		const t = this.native;
		if (!t) throw new Error("Merman render session is disposed.");
		this.activeCalls++;
		try {
			return G(this.runtimeState, () => e(t));
		} finally {
			if (this.activeCalls--, this.activeCalls === 0 && this.pendingFree) {
				const r = this.pendingFree;
				this.pendingFree = null, G(this.runtimeState, () => r.free());
			}
		}
	}
};
const vi = /* @__PURE__ */ new Set([
	"script",
	"iframe",
	"object",
	"embed",
	"applet",
	"form",
	"link",
	"audio",
	"video",
	"canvas",
	"animate",
	"animatemotion",
	"animatetransform",
	"discard",
	"mpath",
	"set"
]), Mi = /* @__PURE__ */ new Set([
	"a",
	"circle",
	"clippath",
	"defs",
	"desc",
	"ellipse",
	"feblend",
	"fecolormatrix",
	"fecomponenttransfer",
	"fecomposite",
	"feconvolvematrix",
	"fediffuselighting",
	"fedisplacementmap",
	"fedistantlight",
	"fedropshadow",
	"feflood",
	"fefunca",
	"fefuncb",
	"fefuncg",
	"fefuncr",
	"fegaussianblur",
	"feimage",
	"femerge",
	"femergenode",
	"femorphology",
	"feoffset",
	"fepointlight",
	"fespecularlighting",
	"fespotlight",
	"fetile",
	"feturbulence",
	"filter",
	"foreignobject",
	"g",
	"image",
	"line",
	"lineargradient",
	"marker",
	"mask",
	"metadata",
	"path",
	"pattern",
	"polygon",
	"polyline",
	"radialgradient",
	"rect",
	"stop",
	"style",
	"svg",
	"switch",
	"symbol",
	"text",
	"textpath",
	"title",
	"tspan",
	"use",
	"view"
]), xi = /* @__PURE__ */ new Set([
	"a",
	"div",
	"span",
	"p",
	"br",
	"b",
	"strong",
	"i",
	"em",
	"s",
	"u",
	"small",
	"sub",
	"sup",
	"code",
	"pre"
]), Ai = /* @__PURE__ */ new Set([
	"autofocus",
	"contenteditable",
	"draggable",
	"tabindex"
]), Ei = 16777216, Ci = 33554432, Ti = 25165824, Ii = 46137344, Di = 16777216, Wi = 33554432, Ri = 67108864, ki = 67108864, $i = 26214400, Le = /* @__PURE__ */ new Set([
	"acTL",
	"fcTL",
	"fdAT"
]), Oi = /* @__PURE__ */ new Set([
	"IHDR",
	"PLTE",
	"IDAT",
	"IEND",
	"tRNS",
	"cHRM",
	"gAMA",
	"iCCP",
	"sBIT",
	"sRGB",
	"cICP",
	"mDCV",
	"iTXt",
	"tEXt",
	"zTXt",
	"bKGD",
	"hIST",
	"pHYs",
	"sPLT",
	"eXIf",
	"tIME"
]), Ni = /* @__PURE__ */ new Set(["iCCP", "zTXt"]), Gi = /^data:image\/(png|gif|jpe?g|webp);base64,([a-z0-9+/]*={0,2})$/i, Vi = /^#(?:[0-9a-f]{3}|[0-9a-f]{4}|[0-9a-f]{6}|[0-9a-f]{8})$/i, fe = /^[a-z][a-z0-9+.-]*:/, zi = /* @__PURE__ */ new Set([
	"callto:",
	"cid:",
	"ftp:",
	"ftps:",
	"http:",
	"https:",
	"mailto:",
	"matrix:",
	"sms:",
	"tel:",
	"xmpp:"
]), Pi = /* @__PURE__ */ new Set([
	"action",
	"background",
	"cite",
	"data",
	"formaction",
	"href",
	"longdesc",
	"manifest",
	"ping",
	"poster",
	"profile",
	"src",
	"usemap"
]), ji = /* @__PURE__ */ new Set([
	"clip-path",
	"color-profile",
	"cursor",
	"fill",
	"filter",
	"marker",
	"marker-end",
	"marker-mid",
	"marker-start",
	"mask",
	"stroke"
]);
function Li(e, t, r) {
	const i = /* @__PURE__ */ new Set(), n = () => r("SVG with an invalid Step animation contract."), s = (u) => {
		if (!u) throw n();
	}, o = (u, w) => {
		s(u.namespace === "http://www.w3.org/2000/svg" && !u.tag.name.includes(":"));
		const g = /* @__PURE__ */ new Map();
		for (const f of u.tag.attributes) f.name === "xmlns" && f.value === "http://www.w3.org/2000/svg" || (s(w.includes(f.name) && !g.has(f.name)), g.set(f.name, N(f.value)));
		return g;
	}, a = (u, w) => {
		const g = u.get(w);
		if (g === void 0) throw n();
		return g;
	}, c = (u) => {
		s(/^(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?$/.test(u));
		const w = Number(u);
		return s(Number.isFinite(w) && w >= 0), w;
	}, m = (u) => (s(u.endsWith("s")), c(u.slice(0, -1))), d = (u, w, g) => {
		const f = o(u, [
			"attributeName",
			"type",
			"values",
			"dur",
			"begin",
			"fill"
		]);
		s(u.tag.name === "animateTransform" && u.children.length === 0 && a(f, "attributeName") === "transform" && a(f, "type") === "scale" && a(f, "values") === "1;1" && a(f, "dur") === g && a(f, "begin") === `${w}.begin` && a(f, "fill") === "remove");
	};
	let l;
	for (const u of e) {
		if (!u.tag.attributes.some((v) => v.name === "class" && N(v.value) === "edge-step-dot")) continue;
		const w = o(u, [
			"class",
			"r",
			"aria-hidden",
			"transform",
			"data-step",
			"fill",
			"stroke"
		]);
		s(u.tag.name === "circle" && a(w, "r") === "4" && a(w, "aria-hidden") === "true");
		const g = u.parent;
		s(g?.tag.name === "g" && g.namespace === "http://www.w3.org/2000/svg" && (g.tag.attributes.find((v) => v.name === "class")?.value.split(/\s+/).includes("edgePaths") ?? !1)), s(!u.forbiddenStepContainer);
		const f = u.previous;
		if (!f) throw n();
		const S = o(f, [
			"class",
			"aria-hidden",
			"d",
			"fill",
			"stroke",
			"stroke-width",
			"stroke-linecap",
			"stroke-opacity",
			"pointer-events",
			"transform",
			"data-step"
		]);
		s(f.tag.name === "path" && a(S, "class") === "edge-step-highlight" && a(S, "aria-hidden") === "true" && a(S, "fill") === "none" && a(S, "stroke-width") === "4" && a(S, "stroke-linecap") === "round" && a(S, "stroke-opacity") === "0.6" && a(S, "pointer-events") === "none");
		const x = f.previous;
		s(x?.tag.name === "path" && x.namespace === "http://www.w3.org/2000/svg" && x.tag.attributes.some((v) => v.name === "data-edge" && v.value === "true") && x.tag.attributes.some((v) => v.name === "id" && v.value !== ""));
		const D = c(a(w, "data-step"));
		s(D > 0 && Number.isInteger(D) && a(S, "data-step") === a(w, "data-step")), s(u.children.length === 2 && f.children.length === 1);
		const E = u.children[0], F = u.children[1], B = f.children[0];
		if (!E || !F || !B) throw n();
		const W = o(E, [
			"id",
			"path",
			"dur",
			"begin",
			"fill"
		]), z = a(W, "id");
		s(E.tag.name === "animateMotion" && E.children.length === 0 && /^[a-z][a-z0-9_-]*$/i.test(z) && t.get(z) === 1 && a(W, "fill") === "remove");
		const Xt = z.lastIndexOf("-") + 1, ue = z.slice(0, Xt), ie = N(x?.tag.attributes.find((v) => v.name === "id")?.value ?? "");
		s(ie.startsWith(ue));
		const Yt = ie.slice(ue.length);
		s(z === `${ue}step_${Array.from(`${Yt}-step`, (v) => /^[a-z0-9]$/i.test(v) ? v : `_${v.codePointAt(0)?.toString(16)}_`).join("")}`);
		const le = u.root?.tag.attributes.find((v) => v.name === "id")?.value;
		s(le !== void 0 && ie.startsWith(`${N(le ?? "")}-`)), s(t.get(ie) === 1 && t.get(N(le ?? "")) === 1);
		const me = a(W, "dur"), U = m(me);
		s(U > 0);
		const he = a(W, "begin").split(`;${z}.end+`);
		s(he.length === 2);
		const Oe = m(he[0] ?? ""), Z = m(he[1] ?? ""), ne = Z / U + 1, Kt = 4 * Number.EPSILON * ne;
		s(Oe === (D - 1) * U && Number.isFinite(ne) && Number.isFinite(Z + U) && Z >= Oe && Math.abs(ne - Math.round(ne)) <= Kt), l && s(l[0] === U && l[1] === Z), l = [U, Z];
		const Ne = a(W, "path"), Ge = a(w, "transform");
		s(a(S, "d") === Ne && a(S, "transform") === Ge), s(Fi(Ne, Ge)), w.has("fill") ? s(a(w, "stroke") === "none" && a(w, "fill") === a(S, "stroke")) : s(!w.has("stroke") && a(S, "stroke") === "currentColor"), d(F, z, me), d(B, z, me);
		for (const v of [
			u,
			f,
			E,
			F,
			B
		]) i.add(v);
	}
	for (const u of e) s(i.has(u));
}
function Fi(e, t) {
	const r = /[MmLlHhVvCcSsQqTtAaZz]|[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?/g, i = {
		m: 2,
		l: 2,
		h: 1,
		v: 1,
		c: 6,
		s: 4,
		q: 4,
		t: 2,
		a: 7,
		z: 0
	};
	let n = 0, s = "", o = 0, a = [];
	for (const l of e.matchAll(r)) {
		const u = e.slice(n, l.index);
		if (!/^\s*(?:,\s*)?$/.test(u)) return !1;
		const w = l[0];
		if (n = l.index + w.length, /^[a-z]$/i.test(w)) {
			if (u.includes(",")) return !1;
			const g = i[s];
			if (s && (g === void 0 || g > 0 && (o === 0 || o % g !== 0)) || !s && w.toLowerCase() !== "m") return !1;
			s = w.toLowerCase(), o = 0;
		} else {
			if (o === 0 && u.includes(",")) return !1;
			const g = i[s], f = Number(w);
			if (!g || !Number.isFinite(f) || (a.length < 2 && a.push(f), s === "a" && (o % 7 < 2 && f < 0 || (o % 7 === 3 || o % 7 === 4) && f !== 0 && f !== 1))) return !1;
			o += 1;
		}
	}
	const c = i[s];
	if (a.length !== 2 || !/^\s*$/.test(e.slice(n)) || c === void 0 || c > 0 && (o === 0 || o % c !== 0)) return !1;
	if (t === "scale(0)") return !0;
	const m = /^translate\(([^,]+),([^,)]+)\) scale\(0\)$/.exec(t), d = /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?$/;
	return m !== null && d.test(m[1] ?? "") && d.test(m[2] ?? "") && Number(m[1]) === a[0] && Number(m[2]) === a[1];
}
const Bi = Object.freeze({ anchorNavigation: "fragment-only" }), Ui = Object.freeze({ anchorNavigation: "mermaid-compatible" });
function Ji(e, t) {
	return new At(e, t, Bi).assertSafe();
}
function xt(e, t) {
	return new At(e, t, Ui).assertSafe();
}
var At = class {
	constructor(e, t, r) {
		this.source = e, this.messagePrefix = t, this.policy = r, this.cursor = 0, this.sawRoot = !1, this.rootDepth = 0, this.rootClosedAt = null, this.foreignObjectDepth = 0, this.embeddedImageEncodedBytes = 0, this.embeddedImageBytes = 0, this.embeddedImagePixels = 0, this.hasFragmentReferences = !1, this.elementStack = [], this.stepElements = [], this.stepStack = [], this.svgIds = /* @__PURE__ */ new Map(), this.inspectSteps = e.includes("edge-step-");
	}
	assertSafe() {
		if (this.source.length > Ri || !hn(this.source, ki)) throw this.error("SVG output exceeds the source byte limit.");
		for (; this.cursor < this.source.length;) {
			const e = this.nextTag();
			if (!e) break;
			if (this.rootClosedAt !== null) throw this.error("malformed SVG output.");
			if (e.kind === "end") {
				const i = Se(e.name);
				if (!this.sawRoot || this.elementStack.length === 0) throw this.error("malformed SVG output.");
				if (this.elementStack.pop() !== i) throw this.error("malformed SVG output.");
				this.stepStack.pop(), i === "foreignobject" && this.foreignObjectDepth > 0 && (this.foreignObjectDepth -= 1), this.rootDepth = this.elementStack.length, this.rootDepth === 0 && (this.rootClosedAt = e.end);
				continue;
			}
			const t = Se(e.name), r = this.foreignObjectDepth > 0;
			if (this.sawRoot) e.selfClosing || (this.elementStack.push(t), this.rootDepth = this.elementStack.length);
			else {
				if (this.sawRoot = !0, t !== "svg") throw this.error("non-SVG output.");
				e.selfClosing ? this.rootClosedAt = e.end : (this.elementStack.push(t), this.rootDepth = this.elementStack.length);
			}
			if (this.assertSafeElementName(t, r), this.assertSafeAttributes(t, e.attributes, r || t === "foreignobject"), this.inspectSteps) {
				const i = this.stepStack[this.stepStack.length - 1], n = {
					tag: e,
					parent: i,
					root: i?.root ?? i,
					forbiddenStepContainer: (i?.forbiddenStepContainer ?? !1) || i !== void 0 && (t === "svg" || t === "foreignobject"),
					children: [],
					namespace: i?.namespace ?? "http://www.w3.org/2000/svg"
				};
				for (const o of e.attributes) if (o.name === "xmlns" && (n.namespace = N(o.value)), o.name === "id") {
					const a = N(o.value);
					this.svgIds.set(a, (this.svgIds.get(a) ?? 0) + 1);
				}
				const s = e.attributes.find((o) => o.name === "class")?.value;
				if (i) {
					(s === "edge-step-dot" || s === "edge-step-highlight") && (n.previous = i.lastChild);
					const o = i.tag.attributes.find((a) => a.name === "class")?.value;
					(o === "edge-step-dot" || o === "edge-step-highlight" || i.tag.name === "animateMotion" || i.tag.name === "animateTransform") && i.children.push(n), i.lastChild = n;
				}
				(s === "edge-step-dot" || s === "edge-step-highlight" || t === "animatemotion" || t === "animatetransform") && this.stepElements.push(n), e.selfClosing || this.stepStack.push(n);
			}
			if (t === "foreignobject" && !e.selfClosing && (this.foreignObjectDepth += 1), t === "style" && !e.selfClosing) {
				const i = pn(this.source, e.end);
				if (i === null) throw this.error("malformed SVG output.");
				const n = this.source.slice(e.end, i);
				this.assertSafeCss(n), this.cursor = i;
			}
		}
		if (!this.sawRoot) throw this.error("non-SVG output.");
		if (this.rootClosedAt === null || this.rootDepth !== 0 || this.elementStack.length !== 0) throw this.error("malformed SVG output.");
		if (this.assertOnlyIgnorableRootTail(this.rootClosedAt), this.foreignObjectDepth !== 0) throw this.error("malformed SVG output.");
		return Li(this.stepElements, this.svgIds, (e) => this.error(e)), Object.freeze({ hasFragmentReferences: this.hasFragmentReferences });
	}
	nextTag() {
		for (;;) {
			const e = this.source.indexOf("<", this.cursor), t = this.stepStack[this.stepStack.length - 1], r = t?.tag.attributes.find((s) => s.name === "class")?.value, i = t && (t.tag.name === "animateMotion" || t.tag.name === "animateTransform" || r === "edge-step-dot" || r === "edge-step-highlight");
			if (i && !He(this.source.slice(this.cursor, e < 0 ? this.source.length : e))) throw this.error("SVG with an invalid Step animation contract.");
			if (e < 0) return this.cursor = this.source.length, null;
			if (!this.sawRoot && !He(this.source.slice(this.cursor, e))) throw this.error("non-SVG output.");
			if (this.source.startsWith("<!--", e)) {
				this.cursor = this.consumeUntil(e + 4, "-->");
				continue;
			}
			if (this.source.startsWith("<?", e)) {
				this.cursor = this.consumeUntil(e + 2, "?>");
				continue;
			}
			if (this.source.startsWith("<![CDATA[", e)) {
				if (i) throw this.error("SVG with an invalid Step animation contract.");
				this.cursor = this.consumeUntil(e + 9, "]]>");
				continue;
			}
			if (this.source.startsWith("<!", e)) throw this.error("SVG with unsupported declarations.");
			const n = this.parseTag(e);
			return this.cursor = n.end, n;
		}
	}
	parseTag(e) {
		let t = e + 1, r = "start";
		this.source[t] === "/" && (r = "end", t += 1), t = P(this.source, t);
		const i = t;
		for (; t < this.source.length && !_n(this.source[t] ?? "");) t += 1;
		const n = this.source.slice(i, t);
		if (!n) throw this.error("malformed SVG output.");
		const s = [];
		for (; t < this.source.length;) {
			t = P(this.source, t);
			const o = this.source[t];
			if (o === ">") return {
				kind: r,
				name: n,
				attributes: s,
				end: t + 1,
				selfClosing: !1
			};
			if (o === "/" && this.source[t + 1] === ">") return {
				kind: r,
				name: n,
				attributes: s,
				end: t + 2,
				selfClosing: !0
			};
			if (r === "end") throw this.error("malformed SVG output.");
			const a = t;
			for (; t < this.source.length && !gn(this.source[t] ?? "");) t += 1;
			const c = this.source.slice(a, t);
			if (!c) throw this.error("malformed SVG output.");
			t = P(this.source, t);
			let m = "";
			if (this.source[t] === "=") {
				t += 1, t = P(this.source, t);
				const d = this.source[t];
				if (d === "\"" || d === "'") {
					const l = t + 1, u = this.source.indexOf(d, l);
					if (u < 0) throw this.error("malformed SVG output.");
					m = this.source.slice(l, u), t = u + 1;
				} else {
					const l = t;
					for (; t < this.source.length && !wn(this.source[t] ?? "");) t += 1;
					m = this.source.slice(l, t);
				}
			}
			s.push({
				name: c,
				value: m
			});
		}
		throw this.error("malformed SVG output.");
	}
	assertSafeElementName(e, t) {
		if (vi.has(e) && !(this.inspectSteps && !t && (e === "animatemotion" || e === "animatetransform"))) throw this.error("SVG with active embedded content.");
		if (t) {
			if (!xi.has(e)) throw this.error("SVG with unsupported foreignObject content.");
			return;
		}
		if (!Mi.has(e) && e !== "animatemotion" && e !== "animatetransform") throw this.error("SVG with unsupported element content.");
	}
	assertSafeAttributes(e, t, r) {
		for (const i of t) {
			if (i.value.length > $i) throw this.error("SVG attribute exceeds the raw value limit.");
			const n = Se(i.name.toLowerCase()), s = N(i.value);
			if (n.startsWith("on")) throw this.error("SVG with event handler attributes.");
			if (e === "a" && this.assertSafeAnchorInteractionAttribute(n, s), n === "base") throw this.error("SVG with base URL attributes.");
			if (n === "srcset" && this.assertSafeSrcset(s), Pi.has(n) && this.assertSafeUrl(i.value, "attribute", e, n), ji.has(n) && this.assertSafeUrlReferences(s, n), n === "style" && this.assertSafeCss(s), r && Ai.has(n)) throw this.error("SVG with interactive foreignObject attributes.");
		}
	}
	assertSafeAnchorInteractionAttribute(e, t) {
		if (e === "download") throw this.error("SVG with unsupported navigation download attributes.");
		if (e === "ping" || e === "attributionsrc") throw this.error("SVG with unsupported navigation tracking attributes.");
		if (e === "target") {
			const r = t.trim();
			if (t !== r) throw this.error("SVG with malformed navigation target attributes.");
			const i = r.toLowerCase();
			if (!(i === "" || this.policy.anchorNavigation === "mermaid-compatible" && (i === "_self" || i === "_blank" || i === "_parent" || i === "_top"))) throw this.error("SVG with unsupported navigation target attributes.");
		}
		if (e === "rel" && t.toLowerCase().split(/\s+/u).includes("opener")) throw this.error("SVG with unsafe navigation relationship attributes.");
	}
	assertSafeUrl(e, t, r, i) {
		const n = t === "attribute" ? N(e) : e, s = n, o = qe(n).toLowerCase(), a = n.trim().toLowerCase();
		if (o.startsWith("#")) {
			this.hasFragmentReferences = !0;
			return;
		}
		if (t === "attribute" && r === "a" && i === "href" && this.policy.anchorNavigation === "mermaid-compatible") {
			this.assertSafeAnchorNavigationUrl(e, s, n, o, a);
			return;
		}
		if (o.startsWith("data:")) {
			if (t !== "attribute" || i !== "href" || r !== "image" && r !== "feimage") throw this.error("SVG with unsafe embedded resource references.");
			this.assertSafeEmbeddedRasterDataUrl(n);
			return;
		}
		throw ye(n) ? this.error(t === "css" ? "SVG with unsafe CSS character references." : "SVG with unsafe URL character references.") : a.startsWith("http://") || a.startsWith("https://") || a.startsWith("//") || !fe.test(o) ? this.error(t === "css" ? "SVG with external CSS resource references." : "SVG with external resource references.") : this.error(t === "css" ? "SVG with unsafe CSS URL references." : "SVG with unsafe URL attributes.");
	}
	assertSafeAnchorNavigationUrl(e, t, r, i, n) {
		if (t !== r || ye(e.replace(/&amp;/gi, "")) || r !== r.trim() || i !== r.toLowerCase()) throw this.error("SVG with unsafe navigation URL attributes.");
		if (!n) throw this.error("SVG with malformed navigation URL attributes.");
		if (n.startsWith("//") || n.includes("\\")) throw this.error("SVG with ambient navigation URL attributes.");
		const s = fe.exec(n);
		if (!s) return;
		const o = s[0].toLowerCase();
		if (!zi.has(o)) throw this.error("SVG with unsafe navigation URL attributes.");
		if (o !== "http:" && o !== "https:" && o !== "ftp:" && o !== "ftps:") return;
		let a;
		try {
			a = new URL(n);
		} catch {
			throw this.error("SVG with malformed navigation URL attributes.");
		}
		if (!a.hostname) throw this.error("SVG with malformed navigation URL attributes.");
	}
	assertSafeEmbeddedRasterDataUrl(e) {
		const t = qi(e);
		if (!t) throw this.error("SVG with malformed embedded raster data URL.");
		if (t.encodedBytes > Ti) throw this.error("SVG embedded raster exceeds the per-image encoded byte limit.");
		if (t.encodedBytes > Ii - this.embeddedImageEncodedBytes) throw this.error("SVG embedded rasters exceed the aggregate encoded byte limit.");
		if (t.decodedBytes > Ei) throw this.error("SVG embedded raster exceeds the per-image byte limit.");
		if (t.decodedBytes > Ci - this.embeddedImageBytes) throw this.error("SVG embedded rasters exceed the aggregate byte limit.");
		const r = Hi(t.payload, t.decodedBytes);
		if (!r) throw this.error("SVG with malformed embedded raster data URL.");
		const i = Xi(r);
		if (!i) throw this.error("SVG with malformed embedded raster image.");
		if (i.format !== t.declaredFormat) throw this.error("SVG embedded raster MIME type does not match its file format.");
		if (i.animated) throw this.error("SVG with animated or multi-frame embedded raster image.");
		if (i.width > Math.floor(Di / i.height)) throw this.error("SVG embedded raster exceeds the per-image pixel limit.");
		const n = i.width * i.height;
		if (n > Wi - this.embeddedImagePixels) throw this.error("SVG embedded rasters exceed the aggregate pixel limit.");
		this.embeddedImageEncodedBytes += t.encodedBytes, this.embeddedImageBytes += t.decodedBytes, this.embeddedImagePixels += n;
	}
	assertSafeSrcset(e) {
		if (e.trim().length !== 0) throw this.error("SVG with srcset resource references.");
	}
	assertSafeCss(e) {
		const t = nn(Je(N(e))), r = t.toLowerCase();
		if (ye(t)) throw this.error("SVG with unsafe CSS character references.");
		if (r.includes("@import")) throw this.error("SVG with external CSS resource references.");
		if (sn(r)) throw this.error("SVG with unsafe shadow CSS selectors.");
		if (Ue(r, "image-set") || Ue(r, "-webkit-image-set")) throw this.error("SVG with external CSS resource references.");
		if (an(r)) throw this.error("SVG with viewport-escaping CSS.");
		let i = 0;
		for (; i < r.length;) {
			const n = r.indexOf("url", i);
			if (n < 0) return;
			if (i = n + 3, i = P(r, i), r[i] !== "(") continue;
			const s = i + 1, o = r.indexOf(")", s);
			if (o < 0) throw this.error("malformed SVG CSS.");
			const a = t.slice(s, o).trim(), c = a.startsWith("\"") && a.endsWith("\"") || a.startsWith("'") && a.endsWith("'") ? a.slice(1, -1) : a;
			this.assertSafeUrl(c, "css"), i = o + 1;
		}
	}
	assertSafeUrlReferences(e, t) {
		const r = Je(N(e)), i = r.toLowerCase();
		let n = 0, s = !1;
		for (; n < i.length;) {
			const a = i.indexOf("url", n);
			if (a < 0) break;
			if (n = a + 3, n = P(i, n), i[n] !== "(") continue;
			s = !0;
			const c = n + 1, m = i.indexOf(")", c);
			if (m < 0) throw this.error("malformed SVG URL references.");
			const d = r.slice(c, m).trim(), l = d.startsWith("\"") && d.endsWith("\"") || d.startsWith("'") && d.endsWith("'") ? d.slice(1, -1) : d;
			this.assertSafeUrl(l, "css"), n = m + 1;
		}
		if (s) return;
		const o = qe(r).toLowerCase();
		if (!(!o || o === "none")) {
			if (o.startsWith("#")) {
				if (t === "fill" || t === "stroke") {
					if (!Vi.test(o)) throw this.error("SVG with malformed hexadecimal paint values.");
					return;
				}
				this.hasFragmentReferences = !0;
				return;
			}
			(o.startsWith("//") || o.startsWith("/") || fe.test(o)) && this.assertSafeUrl(r, "css");
		}
	}
	assertOnlyIgnorableRootTail(e) {
		let t = e;
		for (; t < this.source.length;) {
			if (t = P(this.source, t), t >= this.source.length) return;
			if (this.source.startsWith("<!--", t)) {
				t = this.consumeUntil(t + 4, "-->");
				continue;
			}
			throw this.error("malformed SVG output.");
		}
	}
	consumeUntil(e, t) {
		const r = this.source.indexOf(t, e);
		if (r < 0) throw this.error("malformed SVG output.");
		return r + t.length;
	}
	error(e) {
		return /* @__PURE__ */ new Error(`${this.messagePrefix} ${e}`);
	}
};
function qi(e) {
	const t = Gi.exec(e);
	if (!t) return null;
	const r = t[1]?.toLowerCase(), i = t[2];
	if (!r || !i || i.length % 4 !== 0) return null;
	const n = i.indexOf("=");
	if (n >= 0 && n < i.length - 2) return null;
	const s = i.endsWith("==") ? 2 : i.endsWith("=") ? 1 : 0, o = i.length / 4 * 3 - s;
	return !Number.isSafeInteger(o) || o <= 0 ? null : {
		declaredFormat: r === "jpg" ? "jpeg" : r,
		payload: i,
		encodedBytes: i.length,
		decodedBytes: o
	};
}
function Hi(e, t) {
	const r = new Uint8Array(t);
	let i = 0;
	for (let n = 0; n < e.length; n += 4) {
		const s = se(e[n] ?? ""), o = se(e[n + 1] ?? ""), a = e[n + 2] ?? "", c = e[n + 3] ?? "", m = n + 4 === e.length;
		if (s < 0 || o < 0) return null;
		if (r[i] = s << 2 | o >> 4, i += 1, a === "=") {
			if (!m || c !== "=" || (o & 15) !== 0) return null;
			continue;
		}
		const d = se(a);
		if (d < 0 || i >= t) return null;
		if (r[i] = (o & 15) << 4 | d >> 2, i += 1, c === "=") {
			if (!m || (d & 3) !== 0) return null;
			continue;
		}
		const l = se(c);
		if (l < 0 || i >= t) return null;
		r[i] = (d & 3) << 6 | l, i += 1;
	}
	return i === t ? r : null;
}
function se(e) {
	const t = e.charCodeAt(0);
	return t >= 65 && t <= 90 ? t - 65 : t >= 97 && t <= 122 ? t - 97 + 26 : t >= 48 && t <= 57 ? t - 48 + 52 : e === "+" ? 62 : e === "/" ? 63 : -1;
}
function Xi(e) {
	return Ee(e, 0, [
		137,
		80,
		78,
		71,
		13,
		10,
		26,
		10
	]) ? Yi(e) : oe(e, 0, "GIF87a") || oe(e, 0, "GIF89a") ? Qi(e) : Ee(e, 0, [255, 216]) ? en(e) : oe(e, 0, "RIFF") && oe(e, 8, "WEBP") ? rn(e) : null;
}
function Yi(e) {
	let t = 8, r = 0, i = 0, n = !1, s = !1, o = !1, a = !1, c = !1, m = !1;
	for (; t < e.length;) {
		if (e.length - t < 12) return null;
		const d = we(e, t), l = de(e, t + 4, 4);
		if (d === null || l === null || d > e.length - t - 12 || !Oi.has(l) && !Le.has(l)) return null;
		const u = t + 8, w = u + d + 4;
		if (n) {
			if (l === "IHDR") return null;
		} else {
			if (l !== "IHDR" || d !== 13) return null;
			const g = we(e, u), f = we(e, u + 4);
			if (g === null || f === null || g === 0 || f === 0 || !Ki(e.subarray(u, u + d))) return null;
			r = g, i = f, n = !0;
		}
		if (Le.has(l) && (m = !0), Ni.has(l)) return null;
		if (l === "iTXt") {
			const g = Zi(e, u, d);
			if (g === null || g) return null;
		}
		if (l === "PLTE") {
			if (s || o || d === 0 || d % 3 !== 0 || d > 768) return null;
			s = !0;
		} else if (l === "IDAT") {
			if (a) return null;
			o = !0;
		} else if (l === "IEND") {
			if (d !== 0 || w !== e.length) return null;
			c = !0, t = w;
			break;
		} else o && (a = !0);
		t = w;
	}
	return n && o && c && t === e.length ? {
		format: "png",
		width: r,
		height: i,
		animated: m
	} : null;
}
function Ki(e) {
	const t = e[8], r = e[9];
	return t !== void 0 && (r === 0 ? [
		1,
		2,
		4,
		8,
		16
	] : r === 2 ? [8, 16] : r === 3 ? [
		1,
		2,
		4,
		8
	] : r === 4 || r === 6 ? [8, 16] : []).includes(t) && e[10] === 0 && e[11] === 0 && (e[12] === 0 || e[12] === 1);
}
function Zi(e, t, r) {
	const i = t + r, n = _e(e, t, i, 0);
	if (n === null || n === t || n - t > 79) return null;
	const s = e[n + 1], o = e[n + 2];
	if (s !== 0 && s !== 1 || o !== 0) return null;
	const a = _e(e, n + 3, i, 0);
	return a === null || _e(e, a + 1, i, 0) === null ? null : s === 1;
}
function _e(e, t, r, i) {
	for (let n = t; n < r; n += 1) if (e[n] === i) return n;
	return null;
}
function Qi(e) {
	if (e.length < 14) return null;
	const t = j(e, 6), r = j(e, 8), i = e[10];
	if (t === null || r === null || i === void 0 || t === 0 || r === 0) return null;
	let n = 13;
	const s = (i & 128) !== 0;
	if (s) {
		const d = 3 * 2 ** ((i & 7) + 1);
		if (d > e.length - n) return null;
		n += d;
	}
	let o = 0, a = !1, c = !1, m = !1;
	for (; n < e.length;) {
		const d = e[n];
		if (n += 1, d === 59) {
			m = n === e.length;
			break;
		}
		if (d === 33) {
			const E = e[n];
			if (E === void 0) return null;
			if (n += 1, E === 249) {
				const W = e[n + 1];
				if (c || e[n] !== 4 || W === void 0 || (W & 224) !== 0 || (W >> 2 & 7) > 3 || (W & 2) !== 0 || e[n + 5] !== 0) return null;
				c = !0, n += 6;
				continue;
			}
			if (E === 254) {
				const W = ge(e, n);
				if (W === null) return null;
				n = W;
				continue;
			}
			if (E !== 255 || e[n] !== 11) return null;
			const F = de(e, n + 1, 11), B = ge(e, n);
			if (B === null || F !== "NETSCAPE2.0" && F !== "ANIMEXTS1.0") return null;
			a = !0, n = B;
			continue;
		}
		if (d !== 44 || e.length - n < 9) return null;
		o += 1;
		const l = j(e, n), u = j(e, n + 2), w = j(e, n + 4), g = j(e, n + 6), f = e[n + 8];
		if (l === null || u === null || w === null || g === null || f === void 0 || (f & 24) !== 0 || w === 0 || g === 0 || l + w > t || u + g > r) return null;
		n += 9;
		const S = (f & 128) !== 0;
		if (S) {
			const E = 3 * 2 ** ((f & 7) + 1);
			if (E > e.length - n) return null;
			n += E;
		}
		const x = e[n];
		if (!s && !S || x === void 0 || x < 2 || x > 8) return null;
		n += 1;
		const D = ge(e, n);
		if (D === null) return null;
		n = D, c = !1;
	}
	return m && o > 0 && !c ? {
		format: "gif",
		width: t,
		height: r,
		animated: a || o > 1
	} : null;
}
function ge(e, t) {
	let r = t;
	for (; r < e.length;) {
		const i = e[r];
		if (i === void 0) return null;
		if (r += 1, i === 0) return r;
		if (i > e.length - r) return null;
		r += i;
	}
	return null;
}
function en(e) {
	let t = 2, r = 0, i = 0, n = !1, s = !1;
	for (; t < e.length;) {
		if (e[t] !== 255) return null;
		const o = t;
		for (; e[t] === 255;) t += 1;
		const a = e[t];
		if (a === void 0 || a === 0 || a === 255) return null;
		if (t += 1, a === 217) return n && s && i > 0 && t === e.length ? {
			format: "jpeg",
			width: r,
			height: i,
			animated: !1
		} : null;
		if (a === 216 || a === 1 || a >= 208 && a <= 215) continue;
		const c = ae(e, t);
		if (c === null || c < 2 || c > e.length - t) return null;
		const m = t + 2, d = t + c;
		if (tn(a)) {
			if (n || c < 8) return null;
			const l = ae(e, m + 1), u = ae(e, m + 3);
			if (u === null || l === null || u === 0) return null;
			r = u, i = l, n = !0;
		} else if (a === 220) {
			const l = ae(e, m);
			if (c !== 4 || !n || !s || i !== 0 || l === null || l === 0) return null;
			i = l;
		}
		if (t = d, a === 218) {
			for (s = !0; t < e.length;) {
				const l = e.indexOf(255, t);
				if (l < 0 || l + 1 >= e.length) return null;
				const u = e[l + 1];
				if (u === 0 || u !== void 0 && u >= 208 && u <= 215) {
					t = l + 2;
					continue;
				}
				t = l;
				break;
			}
			if (t === o) return null;
		}
	}
	return null;
}
function tn(e) {
	return e >= 192 && e <= 207 && e !== 196 && e !== 200 && e !== 204;
}
function rn(e) {
	if (e.length < 20) return null;
	const t = Be(e, 4);
	if (t === null || t + 8 !== e.length) return null;
	let r = 12, i = 0, n = 0, s = !1, o = !1, a = !1, c = !1, m = !1;
	for (; r < e.length;) {
		if (e.length - r < 8) return null;
		const d = de(e, r, 4), l = Be(e, r + 4);
		if (d === null || l === null || l > e.length - r - 8) return null;
		const u = r + 8, w = l + (l & 1);
		if (w > e.length - u || (l & 1) !== 0 && e[u + l] !== 0 || r === 12 && d !== "VP8X" && d !== "VP8 " && d !== "VP8L" || r > 12 && !o) return null;
		if (d === "VP8X") {
			if (r !== 12 || s || l !== 10) return null;
			const g = e[u], f = Fe(e, u + 4), S = Fe(e, u + 7);
			if (g === void 0 || (g & 193) !== 0 || e[u + 1] !== 0 || e[u + 2] !== 0 || e[u + 3] !== 0 || f === null || S === null || (f + 1) * (S + 1) > 0xffffffff) return null;
			i = f + 1, n = S + 1, m = (g & 2) !== 0, s = !0, o = !0;
		} else if (d === "VP8 ") {
			if (l < 10 || a) return null;
			const g = e[u];
			if (g === void 0 || (g & 1) !== 0 || !Ee(e, u + 3, [
				157,
				1,
				42
			])) return null;
			const f = j(e, u + 6), S = j(e, u + 8);
			if (f === null || S === null) return null;
			const x = f & 16383, D = S & 16383;
			if (x === 0 || D === 0) return null;
			if (o) {
				if (x !== i || D !== n) return null;
			} else s || (i = x, n = D, s = !0);
			a = !0;
		} else if (d === "VP8L") {
			if (l < 5 || a || c || e[u] !== 47) return null;
			const g = e[u + 1], f = e[u + 2], S = e[u + 3], x = e[u + 4];
			if (g === void 0 || f === void 0 || S === void 0 || x === void 0 || (x & 224) !== 0) return null;
			const D = 1 + g + ((f & 63) << 8), E = 1 + (f >> 6) + (S << 2) + ((x & 15) << 10);
			if (o) {
				if (D !== i || E !== n) return null;
			} else s || (i = D, n = E, s = !0);
			a = !0;
		} else if (d === "ANIM" || d === "ANMF") m = !0;
		else if (d === "ALPH") {
			if (!o || c || a || l === 0) return null;
			c = !0;
		} else if (d !== "ICCP" && d !== "EXIF" && d !== "XMP ") return null;
		r = u + w;
	}
	return r === e.length && s && (a || m) ? {
		format: "webp",
		width: i,
		height: n,
		animated: m
	} : null;
}
function ae(e, t) {
	const r = e[t], i = e[t + 1];
	return r === void 0 || i === void 0 ? null : r * 256 + i;
}
function j(e, t) {
	const r = e[t], i = e[t + 1];
	return r === void 0 || i === void 0 ? null : r + i * 256;
}
function Fe(e, t) {
	const r = e[t], i = e[t + 1], n = e[t + 2];
	return r === void 0 || i === void 0 || n === void 0 ? null : r + i * 256 + n * 65536;
}
function we(e, t) {
	const r = e[t], i = e[t + 1], n = e[t + 2], s = e[t + 3];
	return r === void 0 || i === void 0 || n === void 0 || s === void 0 ? null : r * 16777216 + i * 65536 + n * 256 + s;
}
function Be(e, t) {
	const r = e[t], i = e[t + 1], n = e[t + 2], s = e[t + 3];
	return r === void 0 || i === void 0 || n === void 0 || s === void 0 ? null : r + i * 256 + n * 65536 + s * 16777216;
}
function Ee(e, t, r) {
	return r.every((i, n) => e[t + n] === i);
}
function oe(e, t, r) {
	return de(e, t, r.length) === r;
}
function de(e, t, r) {
	if (t < 0 || r < 0 || r > e.length - t) return null;
	let i = "";
	for (let n = 0; n < r; n += 1) {
		const s = e[t + n];
		if (s === void 0 || s > 127) return null;
		i += String.fromCharCode(s);
	}
	return i;
}
function nn(e) {
	let t = "", r = 0;
	for (; r < e.length;) {
		const i = e.indexOf("/*", r);
		if (i < 0) {
			t += e.slice(r);
			break;
		}
		t += e.slice(r, i);
		const n = e.indexOf("*/", i + 2);
		if (n < 0) break;
		r = n + 2;
	}
	return t;
}
function Ue(e, t) {
	let r = 0;
	for (; r < e.length;) {
		const i = e.indexOf(t, r);
		if (i < 0) return !1;
		r = i + t.length;
		const n = i === 0 ? "" : e[i - 1] ?? "", s = e[r] ?? "";
		if (!Xe(n) && !Xe(s) && e[P(e, r)] === "(") return !0;
	}
	return !1;
}
function sn(e) {
	return e.includes(":host") || e.includes("::slotted");
}
function an(e) {
	return on(e).some((t) => /(?:^|[;{\s])position\s*:\s*(?:fixed|sticky)\b/.test(t) ? !0 : /(?:^|[;{\s])position\s*:\s*absolute\b/.test(t) && /(?:^|[;{\s])(?:inset(?:-(?:block|inline)(?:-(?:start|end))?)?|top|right|bottom|left)\s*:/.test(t));
}
function on(e) {
	const t = [];
	let r = 0;
	for (; r < e.length;) {
		const i = e.indexOf("{", r);
		if (i < 0) break;
		const n = e.indexOf("}", i + 1);
		if (n < 0) break;
		t.push(e.slice(i + 1, n)), r = n + 1;
	}
	return t.length > 0 ? t : [e];
}
function Je(e) {
	let t = "";
	for (let r = 0; r < e.length; r += 1) {
		const i = e[r];
		if (i !== "\\") {
			t += i;
			continue;
		}
		const n = e[r + 1];
		if (n === void 0) continue;
		if (n === `
` || n === "\r" || n === "\f") {
			r += n === "\r" && e[r + 2] === `
` ? 2 : 1;
			continue;
		}
		let s = "", o = r + 1;
		for (; o < e.length && s.length < 6 && Ct(e[o] ?? "");) s += e[o], o += 1;
		if (s.length > 0) {
			t += Et(Number.parseInt(s, 16), ""), e[o] === "\r" && e[o + 1] === `
` ? o += 2 : K(e[o] ?? "") && (o += 1), r = o - 1;
			continue;
		}
		t += n, r += 1;
	}
	return t;
}
function N(e) {
	let t = "", r = 0;
	for (; r < e.length;) {
		const i = e.indexOf("&", r);
		if (i < 0) {
			t += e.slice(r);
			break;
		}
		if (t += e.slice(r, i), (e[i + 1] ?? "") === "#") {
			const s = cn(e, i);
			if (s) {
				t += s.value, r = s.end;
				continue;
			}
		}
		const n = un(e, i);
		if (n) {
			t += n.value, r = n.end;
			continue;
		}
		t += "&", r = i + 1;
	}
	return t;
}
function cn(e, t) {
	let r = t + 2, i = 10;
	e[r]?.toLowerCase() === "x" && (i = 16, r += 1);
	const n = r;
	for (; r < e.length && (i === 16 ? Ct(e[r] ?? "") : ln(e[r] ?? ""));) r += 1;
	if (r === n) return null;
	const s = e.slice(n, r), o = e[r] === ";" ? r + 1 : r;
	return {
		value: Et(Number.parseInt(s, i), e.slice(t, o)),
		end: o
	};
}
const dn = /* @__PURE__ */ new Map([
	["amp", "&"],
	["lt", "<"],
	["gt", ">"],
	["quot", "\""],
	["apos", "'"],
	["colon", ":"],
	["sol", "/"],
	["lpar", "("],
	["rpar", ")"],
	["newline", `
`],
	["tab", "	"]
]);
function un(e, t) {
	let r = t + 1;
	for (; r < e.length && mn(e[r] ?? "");) r += 1;
	if (e[r] !== ";") return null;
	const i = dn.get(e.slice(t + 1, r).toLowerCase());
	return i === void 0 ? null : {
		value: i,
		end: r + 1
	};
}
function ye(e) {
	return /&(?:#x[0-9a-f]+|#\d+|[a-z][a-z0-9]+);?/i.test(e);
}
function Et(e, t) {
	if (!Number.isFinite(e)) return t;
	try {
		return String.fromCodePoint(e);
	} catch {
		return t;
	}
}
function ln(e) {
	return e >= "0" && e <= "9";
}
function mn(e) {
	return e >= "0" && e <= "9" || e >= "A" && e <= "Z" || e >= "a" && e <= "z";
}
function qe(e) {
	let t = "";
	for (const r of e) (r.codePointAt(0) ?? 0) > 32 && (t += r);
	return t;
}
function hn(e, t) {
	let r = 0;
	for (let i = 0; i < e.length; i += 1) {
		const n = e.charCodeAt(i);
		if (n <= 127) r += 1;
		else if (n <= 2047) r += 2;
		else if (n >= 55296 && n <= 56319) {
			const s = e.charCodeAt(i + 1);
			s >= 56320 && s <= 57343 ? (r += 4, i += 1) : r += 3;
		} else r += 3;
		if (r > t) return !1;
	}
	return !0;
}
function Se(e) {
	const t = e.toLowerCase(), r = t.lastIndexOf(":");
	return r >= 0 ? t.slice(r + 1) : t;
}
function pn(e, t) {
	let r = e.indexOf("<", t);
	for (; r >= 0;) {
		if (fn(e, r, "</style")) return r;
		r = e.indexOf("<", r + 1);
	}
	return null;
}
function fn(e, t, r) {
	if (t + r.length > e.length) return !1;
	for (let i = 0; i < r.length; i += 1) {
		const n = e.charCodeAt(t + i);
		if ((n >= 65 && n <= 90 ? n + 32 : n) !== r.charCodeAt(i)) return !1;
	}
	return !0;
}
function P(e, t) {
	for (; t < e.length && K(e[t] ?? "");) t += 1;
	return t;
}
function K(e) {
	return e === " " || e === `
` || e === "\r" || e === "	" || e === "\f";
}
function He(e) {
	for (const t of e) if (!K(t)) return !1;
	return !0;
}
function Ct(e) {
	return e >= "0" && e <= "9" || e >= "a" && e <= "f" || e >= "A" && e <= "F";
}
function Xe(e) {
	return e >= "a" && e <= "z" || e >= "A" && e <= "Z" || e >= "0" && e <= "9" || e === "_" || e === "-";
}
function _n(e) {
	return K(e) || e === ">" || e === "/";
}
function gn(e) {
	return K(e) || e === "=" || e === ">" || e === "/";
}
function wn(e) {
	return K(e) || e === ">";
}
const Tt = Symbol("svg-dom-admission"), It = /* @__PURE__ */ new WeakMap();
function yn(e) {
	return Wt(Ji(e, "Merman rendered"), "self-contained");
}
function Sn(e) {
	return Wt(xt(e, "Merman rendered"), "navigable");
}
function Dt(e, t, r) {
	vn(bn(e, "navigable", t, r, (i) => xt(i, "Merman mounted")).hasFragmentReferences, r);
	for (const i of Array.from(t.querySelectorAll("a"))) {
		const n = i.getAttribute("href") ?? i.getAttributeNS("http://www.w3.org/1999/xlink", "href") ?? i.getAttribute("xlink:href");
		if (!n) continue;
		if (n.trimStart().startsWith("#")) {
			i.setAttribute("target", "_self");
			continue;
		}
		i.setAttribute("target", "_blank");
		const s = new Set((i.getAttribute("rel") ?? "").split(/\s+/u).filter(Boolean).map((o) => o.toLowerCase()));
		s.add("noopener"), s.add("noreferrer"), i.setAttribute("rel", [...s].join(" "));
	}
}
function bn(e, t, r, i, n) {
	if (Mn(e, t), r.ownerDocument !== i) throw new Error("SVG root belongs to a different mount document.");
	const s = i.defaultView?.XMLSerializer ?? globalThis.XMLSerializer;
	return n(s ? new s().serializeToString(r) : r.outerHTML);
}
function vn(e, t) {
	if (!e) return;
	let r, i;
	try {
		r = new URL(t.URL), i = new URL(t.baseURI, r);
	} catch {
		throw new Error("SVG mount document has an invalid URL or base URI.");
	}
	if (r.hash = "", i.hash = "", i.href !== r.href) throw new Error("SVG fragment references would resolve outside the mount document because its base URI differs from its URL.");
}
function Wt(e, t) {
	const r = Object.freeze({
		hasFragmentReferences: e.hasFragmentReferences,
		[Tt]: t
	});
	return It.set(r, t), r;
}
function Mn(e, t) {
	if (typeof e != "object" || e === null) throw new Error("SVG DOM admission was not created by a Merman SVG validator.");
	const r = It.get(e);
	if (r === void 0 || r !== e[Tt]) throw new Error("SVG DOM admission was not created by a Merman SVG validator.");
	if (t !== void 0 && r !== t) throw new Error(`SVG DOM admission grants ${r} capability, not ${t} capability.`);
}
function Re(e, t) {
	const r = e.defaultView?.DOMParser ?? globalThis.DOMParser;
	if (!r) throw new Error("Rendering SVG to an element requires DOMParser support.");
	const i = Sn(t), n = new r().parseFromString(t, "image/svg+xml"), s = n.querySelector("parsererror");
	if (s) throw new Error(s.textContent || "Merman rendered invalid SVG.");
	if (n.documentElement.localName !== "svg") throw new Error("Merman render output did not contain an SVG root element.");
	const o = e.importNode(n.documentElement, !0);
	return Dt(i, o, e), {
		root: o,
		admission: i
	};
}
function Rt(e, t) {
	Dt(t.admission, t.root, e.ownerDocument), e.replaceChildren(t.root);
}
function kt(e, t) {
	const r = I(), i = _().PreparedSource;
	if (!i) throw new Error("Merman prepareSource() is not available in this artifact.");
	return new xn(new i(e, p(t)), r);
}
var xn = class {
	constructor(e, t) {
		this.runtimeState = t, this.activeCalls = 0, this.pendingFree = null, this.native = e;
	}
	renderSvg(e) {
		return this.withNative((t) => t.renderSvg(p(e)));
	}
	renderSvgResult(e) {
		return this.withNative((t) => t.renderSvgResult(p(e)));
	}
	layoutJson(e) {
		return this.withNative((t) => t.layoutJson(p(e)));
	}
	edgeGeometryJson(e) {
		return this.withNative((t) => t.edgeGeometryJson(p(e)));
	}
	renderSvgWithTextMeasurer(e, t) {
		return this.withNative((r) => r.renderSvgWithTextMeasurer(p(t), e));
	}
	renderSvgResultWithTextMeasurer(e, t) {
		return this.withNative((r) => r.renderSvgResultWithTextMeasurer(p(t), e));
	}
	layoutJsonWithTextMeasurer(e, t) {
		return this.withNative((r) => r.layoutJsonWithTextMeasurer(p(t), e));
	}
	edgeGeometryJsonWithTextMeasurer(e, t) {
		return this.withNative((r) => r.edgeGeometryJsonWithTextMeasurer(p(t), e));
	}
	dispose() {
		const e = this.native;
		e && (this.native = null, this.activeCalls > 0 ? this.pendingFree = e : G(this.runtimeState, () => e.free()));
	}
	withNative(e) {
		const t = this.native;
		if (!t) throw new Error("Merman prepared source is disposed.");
		this.activeCalls++;
		try {
			return G(this.runtimeState, () => e(t));
		} finally {
			if (this.activeCalls--, this.activeCalls === 0 && this.pendingFree) {
				const r = this.pendingFree;
				this.pendingFree = null, G(this.runtimeState, () => r.free());
			}
		}
	}
};
function ke(e, t) {
	return _().renderSvg(e, p(t));
}
function An(e, t) {
	return _().renderSvgResult(e, p(t));
}
function En(e, t, r) {
	const i = _().renderSvgResultWithTextMeasurer;
	if (!i) throw new Error("Merman WASM does not expose renderSvgResultWithTextMeasurer(). Rebuild @mermanjs/web.");
	return i(e, p(r), t);
}
function Cn(e, t) {
	return _().svgPlanJson(e, p(t));
}
function Tn(e, t) {
	return _().materializeTheme($t(e, "theme design"), p(t));
}
function In(e, t) {
	return _().describeThemeSupport($t(e, "theme support query"), p(t));
}
function Dn(e, t) {
	return _().exportThemePreset(e, p(t));
}
function $t(e, t) {
	return typeof e == "string" ? e : Te(e, t);
}
function Ot(e, t) {
	return _().edgeGeometryJson(e, p(t));
}
function Wn(e, t) {
	return JSON.parse(Ot(e, t));
}
function Rn(e, t, r) {
	const i = _().edgeGeometryJsonWithTextMeasurer;
	if (!i) throw new Error("Merman WASM does not expose edgeGeometryJsonWithTextMeasurer(). Rebuild @mermanjs/web.");
	return i(e, p(r), t);
}
function kn(e, t, r) {
	const i = _().renderSvgWithTextMeasurer;
	if (!i) throw new Error("Merman WASM does not expose renderSvgWithTextMeasurer(). Rebuild @mermanjs/web.");
	return i(e, p(r), t);
}
function $n(e, t, r) {
	const i = _().layoutJsonWithTextMeasurer;
	if (!i) throw new Error("Merman WASM does not expose layoutJsonWithTextMeasurer(). Rebuild @mermanjs/web.");
	return i(e, p(r), t);
}
function On(e) {
	let t = null, r = !1;
	return {
		measure: (n) => {
			if (!r) try {
				return t && !Ye(t) && (et(t), t = null), t ?? (t = Un(e)), !t || !Ye(t) ? void 0 : Nn(t, n);
			} catch {
				return;
			}
		},
		dispose() {
			r || (r = !0, t && (et(t), t = null));
		}
	};
}
const k = "http://www.w3.org/2000/svg";
function Ye(e) {
	return e.html.isConnected && e.svg.isConnected && e.mermaidDimensionsSvg.isConnected;
}
function Nn(e, t) {
	if (!t.text) return Gn(t);
	switch (t.operation) {
		case "measure": return Fn(e, t, "direct");
		case "computed-length": return ee(e, t, "tspan", "start"), typeof e.tspan.getComputedTextLength != "function" ? void 0 : {
			kind: "length",
			length: Math.max(0, e.tspan.getComputedTextLength())
		};
		case "bbox-x":
		case "bbox-x-with-ascii-overhang":
		case "title-bbox-x": {
			const r = O(e, t, "direct", "middle");
			return {
				kind: "horizontal-extents",
				bbox_left: Math.max(0, -r.x),
				bbox_right: Math.max(0, r.x + r.width)
			};
		}
		case "simple-bbox-width": return {
			kind: "length",
			length: Math.max(0, O(e, Ce(t), "tspan").width)
		};
		case "wrap-probe-bbox-width": return {
			kind: "length",
			length: Math.max(0, O(e, t, "tspan").width)
		};
		case "raw-bbox-width": return {
			kind: "length",
			length: Math.max(0, O(e, t, "direct").width)
		};
		case "raw-bbox-height": return {
			kind: "length",
			length: Math.max(0, O(e, t, "direct").height)
		};
		case "html-line-height": return zt(e.html, t), Object.assign(e.html.style, {
			display: "inline-block",
			width: "auto",
			maxWidth: "none",
			whiteSpace: "nowrap"
		}), e.html.textContent = t.text, {
			kind: "length",
			length: Math.max(0, e.html.getBoundingClientRect().height)
		};
		case "raw-bbox-y-offset": return {
			kind: "length",
			length: O(e, t, "direct").y
		};
		case "raw-middle-bbox-y-offset":
		case "raw-hanging-bbox-y-offset": {
			const r = ee(e, t, "direct", "start");
			return r.setAttribute("dominant-baseline", t.operation === "raw-middle-bbox-y-offset" ? "middle" : "hanging"), {
				kind: "length",
				length: r.getBBox().y
			};
		}
		case "bounding-client-rect-width": {
			const r = ee(e, t, "direct", "start");
			return {
				kind: "length",
				length: Math.max(0, r.getBoundingClientRect().width)
			};
		}
		case "tspan-bbox-width": return {
			kind: "length",
			length: Math.max(0, O(e, t, "tspan").width)
		};
		case "tspan-bbox-height": return {
			kind: "length",
			length: Math.max(0, O(e, t, "tspan").height)
		};
		case "create-text-bbox-y-offset": return {
			kind: "length",
			length: Ze(e, t, !1)
		};
		case "create-text-middle-bbox-y-offset": return {
			kind: "length",
			length: Ze(e, t, !0)
		};
		case "mermaid-calculate-text-dimensions": return Vn(e, t);
		case "canvas-measure-text-width": return zn(e, t);
		case "simple-bbox-height": return {
			kind: "length",
			length: Math.max(0, O(e, Ce(t), "tspan").height)
		};
		case "wrapped": return t.wrap_mode === "html-like" ? Nt(e.html, t).metrics : Gt(e, t);
		case "wrapped-with-raw-width": {
			const r = Pn(e, t);
			return {
				...r.metrics,
				kind: "wrapped-with-raw-width",
				raw_width: r.rawWidth
			};
		}
	}
}
function Gn(e) {
	switch (e.operation) {
		case "bbox-x":
		case "bbox-x-with-ascii-overhang":
		case "title-bbox-x": return {
			kind: "horizontal-extents",
			bbox_left: 0,
			bbox_right: 0
		};
		case "html-line-height":
		case "tspan-bbox-height":
		case "simple-bbox-height":
		case "raw-bbox-height":
		case "raw-bbox-y-offset":
		case "raw-middle-bbox-y-offset":
		case "raw-hanging-bbox-y-offset":
		case "create-text-bbox-y-offset":
		case "create-text-middle-bbox-y-offset": return {
			kind: "length",
			length: 0
		};
		case "measure":
		case "wrapped":
		case "mermaid-calculate-text-dimensions": return {
			kind: "metrics",
			width: 0,
			height: 0,
			line_count: 1
		};
		case "wrapped-with-raw-width": return {
			kind: "wrapped-with-raw-width",
			width: 0,
			height: 0,
			line_count: 1,
			raw_width: 0
		};
		default: return {
			kind: "length",
			length: 0
		};
	}
}
function Ce(e) {
	return {
		...e,
		text: e.text.replace(/<\/?br\s*\/?>/gi, " ")
	};
}
function Vn(e, t) {
	const r = e.mermaidDimensionsText, i = e.mermaidDimensionsTspan;
	Ke(r), Ke(i), r.setAttribute("x", "0"), r.setAttribute("y", "0"), r.style.textAnchor = "start", $(r.style, "fontSize", `${t.font_size}px`), $(r.style, "fontWeight", t.font_weight ?? "400"), $(r.style, "fontFamily", t.font_family ?? "Arial"), i.setAttribute("x", "0"), i.textContent = Ce(t).text, r.appendChild(i);
	const n = r.getBBox();
	if (n.width === 0 && n.height === 0) throw new Error("svg element not in render tree");
	return {
		kind: "metrics",
		width: Math.max(0, n.width),
		height: Math.max(0, n.height),
		line_count: 1
	};
}
function Ke(e) {
	e.replaceChildren(), e.style.cssText = "";
	for (const t of e.getAttributeNames()) e.removeAttribute(t);
}
function zn(e, t) {
	if (!Number.isFinite(t.font_size) || t.font_size < 0) return;
	e.canvasContext === void 0 && (e.canvasContext = e.html.ownerDocument.createElement("canvas").getContext("2d"));
	const r = e.canvasContext;
	if (!r || typeof r.measureText != "function") return;
	const i = `${t.font_style} ${t.font_weight ?? "normal"} ${t.font_size}px ${t.font_family ?? "sans-serif"}`;
	r.save();
	try {
		r.font = "10px sans-serif";
		const n = r.font;
		if (r.font = i, r.font === n) {
			r.font = "12px serif";
			const o = r.font;
			if (r.font = i, r.font === o) return;
		}
		const s = r.measureText(t.text).width;
		return Number.isFinite(s) ? {
			kind: "length",
			length: Math.max(0, s)
		} : void 0;
	} finally {
		r.restore();
	}
}
function Pn(e, t) {
	if (t.wrap_mode === "html-like") return Nt(e.html, t);
	const r = Math.max(0, O(e, t, "tspan").width);
	return {
		metrics: Gt(e, t),
		rawWidth: r
	};
}
function Nt(e, t) {
	zt(e, t);
	const r = Qe(e, t.text, {
		display: "inline-block",
		width: "auto",
		maxWidth: "none",
		whiteSpace: "nowrap"
	}), i = jt(t);
	return i === null || r.width <= i ? {
		metrics: r,
		rawWidth: r.width
	} : {
		metrics: Qe(e, t.text, {
			display: "table",
			width: `${i}px`,
			maxWidth: `${i}px`,
			whiteSpace: "break-spaces"
		}),
		rawWidth: r.width
	};
}
function Gt(e, t) {
	if (!Number.isFinite(t.line_height) || t.line_height < 0) throw new Error("Invalid SVG text measurement line height.");
	const r = jt(t), i = t.wrap_mode === "svg-like", n = Vt(t.text).flatMap((o) => r === null ? [o] : Ln(e, t, o, r, i));
	$e(e.wrappedText, t), e.wrappedText.setAttribute("x", "0"), e.wrappedText.setAttribute("y", "0"), e.wrappedText.setAttribute("text-anchor", "start"), e.wrappedText.textContent = "";
	for (const [o, a] of n.entries()) {
		const c = e.svg.ownerDocument.createElementNS(k, "tspan");
		c.setAttribute("x", "0"), c.setAttribute("dy", o === 0 ? "0" : `${t.line_height}px`), c.textContent = a || "​", e.wrappedText.appendChild(c);
	}
	const s = e.wrappedText.getBBox();
	return {
		kind: "metrics",
		width: Math.max(0, s.width),
		height: Math.max(0, s.height),
		line_count: Math.max(1, n.length)
	};
}
function Ze(e, t, r) {
	const i = e.formattedTextGroup, n = e.formattedText;
	for (const o of [
		"dy",
		"alignment-baseline",
		"dominant-baseline",
		"text-anchor"
	]) i.removeAttribute(o);
	r && (i.setAttribute("dy", "1em"), i.setAttribute("alignment-baseline", "middle"), i.setAttribute("dominant-baseline", "middle"), i.setAttribute("text-anchor", "middle")), $e(n, t), n.removeAttribute("x"), n.removeAttribute("text-anchor"), n.setAttribute("y", "-10.1"), n.textContent = "";
	const s = e.svg.ownerDocument.createElementNS(k, "tspan");
	return s.setAttribute("x", "0"), s.setAttribute("y", "-0.1em"), s.setAttribute("dy", "1.1em"), s.textContent = t.text || "​", n.appendChild(s), n.getBBox().y;
}
function Vt(e) {
	const t = e.split(/(?:<br\s*\/?>|\r?\n)/gi);
	return t.length === 0 ? [""] : t;
}
function jn(e) {
	return typeof Intl.Segmenter == "function" ? [...new Intl.Segmenter().segment(e)].map(({ segment: t }) => t) : Array.from(e);
}
function Ln(e, t, r, i, n) {
	const s = r.trim().split(/\s+/u).filter(Boolean);
	if (s.length === 0) return [""];
	const o = [];
	let a = "";
	for (const c of s) {
		const m = a ? `${a} ${c}` : c;
		if (be(e, t, m) <= i) {
			a = m;
			continue;
		}
		if (a && (o.push(a), a = ""), !n || be(e, t, c) <= i) {
			a = c;
			continue;
		}
		let d = "";
		for (const l of jn(c)) {
			const u = `${d}${l}`;
			d && be(e, t, u) > i ? (o.push(d), d = l) : d = u;
		}
		a = d;
	}
	return a && o.push(a), o.length === 0 ? [""] : o;
}
function be(e, t, r) {
	return ee(e, {
		...t,
		text: r
	}, "tspan", "start"), Math.max(0, e.tspanText.getBBox().width);
}
function Fn(e, t, r) {
	const i = O(e, t, r);
	return {
		kind: "metrics",
		width: Math.max(0, i.width),
		height: Math.max(0, i.height),
		line_count: 1
	};
}
function O(e, t, r, i = "start") {
	return ee(e, t, r, i).getBBox();
}
function ee(e, t, r, i) {
	const n = r === "direct" ? e.directText : e.tspanText;
	return n.removeAttribute("dominant-baseline"), $e(n, t), n.setAttribute("x", "0"), n.setAttribute("y", "0"), n.setAttribute("text-anchor", i), r === "direct" ? n.textContent = t.text : e.tspan.textContent = t.text, n;
}
function zt(e, t) {
	Pt(e.style, t), $(e.style, "lineHeight", `${t.line_height ?? t.font_size}px`), e.dir = t.direction;
}
function $e(e, t) {
	Pt(e.style, t), $(e.style, "whiteSpace", t.white_space);
}
function Pt(e, t) {
	$(e, "fontFamily", t.font_family ?? "sans-serif"), $(e, "fontSize", `${t.font_size}px`), $(e, "fontWeight", t.font_weight ?? "normal"), $(e, "fontStyle", t.font_style), $(e, "letterSpacing", `${t.letter_spacing ?? 0}px`), $(e, "wordSpacing", `${t.word_spacing ?? 0}px`), t.direction === "auto" ? e.direction = "" : $(e, "direction", t.direction);
}
function $(e, t, r) {
	if (e[t] = "", e[t] = r, !e[t]) throw new Error(`Browser rejected text measurement ${t}.`);
}
function Qe(e, t, r) {
	e.style.display = r.display, e.style.width = r.width, e.style.maxWidth = r.maxWidth, e.style.whiteSpace = r.whiteSpace, Bn(e, t);
	const i = e.getBoundingClientRect(), n = parseFloat(e.style.lineHeight);
	if (!Number.isFinite(n) || n <= 0) throw new Error("Unsupported HTML text measurement line height.");
	const s = Math.max(0, i.height);
	return {
		kind: "metrics",
		width: Math.max(0, i.width),
		height: s,
		line_count: Math.max(1, Math.round(s / n))
	};
}
function Bn(e, t) {
	const r = Vt(t);
	if (r.length === 1) {
		e.textContent = r[0];
		return;
	}
	const i = [];
	for (const [n, s] of r.entries()) n > 0 && i.push(e.ownerDocument.createElement("br")), i.push(e.ownerDocument.createTextNode(s));
	e.replaceChildren(...i);
}
function jt(e) {
	return !e.has_max_width || typeof e.max_width != "number" || !Number.isFinite(e.max_width) || e.max_width <= 0 ? null : e.max_width;
}
function Un(e) {
	const t = e ?? globalThis.document;
	if (!t || !t.body || typeof t.createElementNS != "function") return null;
	let r = null, i = null, n = null;
	try {
		r = t.createElement("div"), r.setAttribute("aria-hidden", "true"), r.setAttribute("data-merman-text-measure-probe", "html"), Object.assign(r.style, {
			position: "fixed",
			left: "-10000px",
			top: "-10000px",
			visibility: "hidden",
			contain: "layout style paint",
			boxSizing: "border-box",
			padding: "0",
			margin: "0",
			border: "0",
			display: "block"
		}), t.body.appendChild(r), i = t.createElementNS(k, "svg"), i.setAttribute("aria-hidden", "true"), i.setAttribute("data-merman-text-measure-probe", "svg"), i.setAttribute("width", "0"), i.setAttribute("height", "0"), Object.assign(i.style, {
			position: "fixed",
			left: "-10000px",
			top: "-10000px",
			visibility: "hidden",
			overflow: "visible"
		});
		const s = t.createElementNS(k, "text"), o = t.createElementNS(k, "text"), a = t.createElementNS(k, "tspan"), c = t.createElementNS(k, "text"), m = t.createElementNS(k, "g"), d = t.createElementNS(k, "text");
		m.appendChild(d), o.appendChild(a), i.appendChild(s), i.appendChild(o), i.appendChild(c), i.appendChild(m), t.body.appendChild(i), n = t.createElementNS(k, "svg"), n.setAttribute("aria-hidden", "true"), n.setAttribute("data-merman-text-measure-probe", "mermaid-dimensions"), n.setAttribute("width", "0"), n.setAttribute("height", "0"), Object.assign(n.style, {
			position: "fixed",
			left: "-10000px",
			top: "-10000px",
			visibility: "hidden",
			overflow: "visible"
		});
		const l = t.createElementNS(k, "text"), u = t.createElementNS(k, "tspan");
		return l.appendChild(u), n.appendChild(l), t.body.appendChild(n), {
			html: r,
			svg: i,
			directText: s,
			tspanText: o,
			tspan: a,
			wrappedText: c,
			formattedTextGroup: m,
			formattedText: d,
			mermaidDimensionsSvg: n,
			mermaidDimensionsText: l,
			mermaidDimensionsTspan: u
		};
	} catch (s) {
		throw q(n), q(i), q(r), s;
	}
}
function et(e) {
	e.canvasContext = null, q(e.mermaidDimensionsSvg), q(e.svg), q(e.html);
}
function q(e) {
	try {
		e?.remove();
	} catch {}
}
function Jn(e, t) {
	if (typeof document > "u") throw new Error("renderSvgElement() requires a browser DOM.");
	return qn(document, e, t);
}
function qn(e, t, r) {
	return Re(e, ke(t, r)).root;
}
function Hn(e, t, r) {
	const i = e.ownerDocument;
	if (!i) throw new Error("renderSvgToElement() requires a target with an owner document.");
	const n = Re(i, ke(t, r));
	return Rt(e, n), n.root;
}
function Lt(e, t) {
	return _().parseJson(e, p(t));
}
function Xn(e, t) {
	return JSON.parse(Lt(e, t));
}
function Ft(e, t) {
	return _().layoutJson(e, p(t));
}
function Yn(e, t) {
	return JSON.parse(Ft(e, t));
}
const te = /* @__PURE__ */ new WeakMap();
let ve, Kn = 0;
function tt(e) {
	const t = p(e.prepareOptions), r = JSON.parse(p(e.outputOptions) ?? "{}");
	return {
		prepare: t,
		output: r,
		adaptation: r.layout?.adaptation ?? e.prepareOptions?.layout?.adaptation,
		measurement: e.textMeasurement ?? "deterministic",
		onRender: e.onRender,
		onError: e.onError
	};
}
function Zn(e, t, r = {}) {
	te.get(e)?.destroy();
	const i = e.ownerDocument.defaultView?.crypto ?? globalThis.crypto;
	ve ?? (ve = Array.from(i.getRandomValues(/* @__PURE__ */ new Uint32Array(4)), (s) => s.toString(16)).join("-"));
	const n = new Qn(e, I(), `merman-mount-${ve}-${++Kn}`);
	return te.set(e, n), n.update(t, r), n;
}
var Qn = class {
	constructor(e, t, r) {
		this.target = e, this.runtime = t, this.diagramId = r, this.requestedSource = "", this.publishedResult = null, this.lastError = null, this.state = "pending", this.options = tt({}), this.settingsError = null, this.version = 0, this.rendering = !1, this.candidate = null, this.lastGood = null, this.document = null, this.observer = null, this.probes = null, this.fontListener = null, this.frame = null, this.realmVersion = 0, this.observedWidth = null;
	}
	get source() {
		return this.requestedSource;
	}
	get result() {
		return this.publishedResult;
	}
	get error() {
		return this.lastError;
	}
	get status() {
		return this.state;
	}
	update(e, t) {
		this.assertLive(), this.requestedSource = e;
		const r = this.invalidate();
		if (t !== void 0) {
			this.settingsError = null;
			try {
				this.options = tt(t);
			} catch (i) {
				this.settingsError = { error: i }, this.fail(i, r);
				return;
			}
		}
		this.bindDocument(), this.request(r);
	}
	refresh() {
		this.assertLive();
		const e = this.invalidate();
		this.bindDocument(), this.probes?.dispose(), this.probes = null, this.request(e);
	}
	destroy() {
		this.state !== "destroyed" && (this.invalidate(), this.state = "destroyed", this.releaseDocument(), this.candidate?.prepared.dispose(), this.lastGood !== this.candidate && this.lastGood?.prepared.dispose(), this.candidate = this.lastGood = null, te.get(this.target) === this && te.delete(this.target));
	}
	assertLive() {
		if (this.state === "destroyed") throw new Error("Merman mounted diagram is destroyed.");
	}
	current(e) {
		return this.state !== "destroyed" && this.version === e && te.get(this.target) === this;
	}
	invalidate() {
		return this.version++, this.frame && this.frame.view.cancelAnimationFrame(this.frame.id), this.frame = null, this.version;
	}
	request(e) {
		this.rendering ? this.schedule(e) : this.render(e);
	}
	schedule(e = this.version) {
		if (!this.current(e) || this.frame) return;
		const t = this.document?.defaultView;
		t && (this.frame = {
			view: t,
			id: t.requestAnimationFrame(() => {
				this.frame = null, this.current(e) && this.render(e);
			})
		});
	}
	bindDocument() {
		const e = this.target.ownerDocument;
		if (this.document === e) return;
		this.releaseDocument(), this.document = e;
		const t = this.realmVersion, r = e.defaultView;
		r?.ResizeObserver && (this.observer = new r.ResizeObserver((n) => {
			if (this.document !== e || this.realmVersion !== t || this.target.ownerDocument !== e || !n.find((a) => a.target === this.target)) return;
			const s = this.availableWidth();
			if (s === this.observedWidth) return;
			const o = !this.observedWidth || this.observedWidth <= 0;
			this.observedWidth = s, (this.options.adaptation === "fit-width" || this.state === "pending" || o) && this.schedule(this.invalidate());
		}), this.observer.observe(this.target));
		const i = () => {
			this.state === "destroyed" || this.document !== e || this.realmVersion !== t || this.target.ownerDocument !== e || this.options.measurement === "deterministic" || (this.probes?.dispose(), this.probes = null, this.schedule(this.invalidate()));
		};
		this.fontListener = i, e.fonts?.addEventListener("loadingdone", i), e.fonts?.addEventListener("loadingerror", i), e.fonts?.ready.then(i);
	}
	releaseDocument() {
		this.realmVersion++, this.observer?.disconnect(), this.observer = null, this.document && this.fontListener && (this.document.fonts?.removeEventListener("loadingdone", this.fontListener), this.document.fonts?.removeEventListener("loadingerror", this.fontListener)), this.fontListener = null, this.probes?.dispose(), this.probes = null, this.document = null, this.observedWidth = null;
	}
	availableWidth() {
		const e = this.document?.defaultView?.getComputedStyle(this.target);
		return e?.visibility === "hidden" || e?.visibility === "collapse" ? 0 : this.target.clientWidth - parseFloat(e?.paddingLeft || "0") - parseFloat(e?.paddingRight || "0");
	}
	render(e) {
		if (!this.current(e) || this.target.ownerDocument !== this.document) return;
		if (this.settingsError) {
			this.fail(this.settingsError.error, e);
			return;
		}
		const t = this.availableWidth();
		if (this.observedWidth = t, !this.target.isConnected || !Number.isFinite(t) || t <= 0) {
			this.state = "pending";
			return;
		}
		this.rendering = !0, this.state = "rendering";
		let r = null;
		try {
			const i = this.retainedSource(), n = {
				...this.options.output,
				svg: {
					...this.options.output.svg,
					diagram_id: this.diagramId
				}
			};
			this.options.adaptation === "fit-width" && (n.layout = {
				...n.layout,
				container_width: t
			});
			const s = this.options.measurement;
			s === "browser" && (this.probes ?? (this.probes = On(this.document)));
			const o = s === "browser" ? this.probes.measure : typeof s == "function" ? s : null;
			if (r = o ? i.prepared.renderSvgResultWithTextMeasurer(o, n) : i.prepared.renderSvgResult(n), !this.current(e) || this.target.ownerDocument !== this.document) return;
			const a = Re(this.document, r.svg);
			if (!this.current(e) || this.target.ownerDocument !== this.document || (Rt(this.target, a), !this.current(e))) return;
			const c = this.lastGood;
			this.lastGood = i, c !== i && c?.prepared.dispose(), this.publishedResult = r, this.lastError = null, this.state = "ready";
		} catch (i) {
			this.fail(i, e);
			return;
		} finally {
			this.rendering = !1;
		}
		if (r && this.current(e)) try {
			this.options.onRender?.(r, this);
		} catch (i) {
			this.fail(i, e);
		}
	}
	retainedSource() {
		const e = (t) => t?.source === this.requestedSource && t.options === this.options.prepare;
		return e(this.candidate) ? this.candidate : (this.candidate !== this.lastGood && this.candidate?.prepared.dispose(), this.candidate = null, e(this.lastGood) ? this.candidate = this.lastGood : this.candidate = {
			source: this.requestedSource,
			options: this.options.prepare,
			prepared: G(this.runtime, () => kt(this.requestedSource, this.options.prepare))
		}, this.candidate);
	}
	fail(e, t) {
		if (this.current(t)) {
			this.lastError = e, this.state = "failed";
			try {
				this.options.onError?.(e, this);
			} catch (r) {
				this.current(t) && (this.lastError = r);
			}
		}
	}
};
const rt = /* @__PURE__ */ new WeakMap();
function es(e, t) {
	return _().renderAscii(e, p(t));
}
function ts(e, t) {
	return _().renderAsciiResult(e, p(t));
}
function rs() {
	const e = Ut();
	return e.supportedDiagrams ?? (e.supportedDiagrams = _().asciiSupportedDiagrams().map(Jt)), [...e.supportedDiagrams];
}
function Bt() {
	const e = Ut();
	return e.capabilities ?? (e.capabilities = _().asciiCapabilities().map(ns)), e.capabilities.map((t) => ({
		...t,
		graph_presentations: [...t.graph_presentations],
		layout_profiles: [...t.layout_profiles],
		width_profiles: [...t.width_profiles],
		encodings: [...t.encodings],
		fallback_encodings: [...t.fallback_encodings],
		supported_semantics: [...t.supported_semantics],
		limits: [...t.limits],
		evidence: t.evidence.map((r) => ({ ...r }))
	}));
}
function is() {
	return Bt().filter((e) => e.primary_projection === "diagrammatic").map((e) => Jt(e.diagram_type));
}
function Ut() {
	const e = I();
	let t = rt.get(e);
	return t || (t = {
		capabilities: null,
		supportedDiagrams: null
	}, rt.set(e, t)), t;
}
function Jt(e) {
	if (fr(e)) return e;
	throw new Error(`Merman WASM returned unknown ASCII diagram type: ${e}`);
}
function ns(e) {
	if (!e || typeof e != "object") throw new Error("Merman WASM returned an invalid ASCII capability.");
	if (typeof e.diagram_type != "string") throw new Error("Merman WASM returned an invalid ASCII capability.");
	const t = Array.isArray(e.evidence) ? e.evidence.map(ls) : [], r = cs(e.semantic_coverage), i = ds(e.primary_projection), n = us(r, i);
	if (e.support_level !== n) throw new Error("Merman WASM returned an inconsistent ASCII compatibility support level.");
	return {
		diagram_type: e.diagram_type,
		display_name: typeof e.display_name == "string" ? e.display_name : e.diagram_type,
		semantic_coverage: r,
		primary_projection: i,
		structured_text_fallback: !!e.structured_text_fallback,
		graph_presentations: ss(e.graph_presentations),
		layout_profiles: as(e.layout_profiles),
		width_profiles: os(e.width_profiles),
		encodings: it(e.encodings, "encodings"),
		fallback_encodings: it(e.fallback_encodings, "fallback_encodings"),
		support_level: n,
		supported_semantics: Array.isArray(e.supported_semantics) ? e.supported_semantics.map(String) : [],
		limits: Array.isArray(e.limits) ? e.limits.map(String) : [],
		evidence: t
	};
}
function ss(e) {
	if (!Array.isArray(e)) throw new Error("Merman WASM returned invalid ASCII graph presentations.");
	return e.map((t) => {
		if (t === "strict" || t === "adaptive") return t;
		throw new Error("Merman WASM returned an unknown ASCII graph presentation.");
	});
}
function as(e) {
	if (!Array.isArray(e)) throw new Error("Merman WASM returned invalid ASCII layout profiles.");
	return e.map((t) => {
		if (t === "canonical" || t === "compact" || t === "auto") return t;
		throw new Error("Merman WASM returned an unknown ASCII layout profile.");
	});
}
function os(e) {
	if (!Array.isArray(e)) throw new Error("Merman WASM returned invalid ASCII width profiles.");
	return e.map((t) => {
		if (t === "unicode" || t === "cjk") return t;
		throw new Error("Merman WASM returned an unknown ASCII width profile.");
	});
}
function it(e, t) {
	if (!Array.isArray(e)) throw new Error(`Merman WASM returned invalid ASCII ${t}.`);
	return e.map((r) => {
		if (r === "plain" || r === "ansi16" || r === "ansi256" || r === "truecolor" || r === "html") return r;
		throw new Error(`Merman WASM returned an unknown ASCII ${t} value.`);
	});
}
function cs(e) {
	if (e === null || e === "full" || e === "partial") return e;
	throw new Error("Merman WASM returned an invalid ASCII semantic coverage.");
}
function ds(e) {
	if (e === "diagrammatic" || e === "structured_text" || e === "none") return e;
	throw new Error("Merman WASM returned an invalid ASCII primary projection.");
}
function us(e, t) {
	if (e === null || t === "none") {
		if (e === null && t === "none") return "unsupported";
		throw new Error("Merman WASM returned an invalid ASCII capability combination.");
	}
	return t === "structured_text" ? "summary" : e;
}
function ls(e) {
	return {
		kind: typeof e.kind == "string" ? e.kind : "support_matrix",
		source: typeof e.source == "string" ? e.source : "",
		note: typeof e.note == "string" ? e.note : ""
	};
}
function ms(e, t, r, i) {
	const n = I();
	return new hs(new (R("createEditorSession", _().EditorSession))(e, t, r, p(i)), n);
}
var hs = class {
	constructor(e, t) {
		this.runtimeState = t, this.native = e;
	}
	get version() {
		return this.withNative((e) => e.version);
	}
	get uri() {
		return this.withNative((e) => e.uri);
	}
	update(e, t) {
		this.withNative((r) => r.update(e, t));
	}
	diagnostics() {
		return this.withNative((e) => e.diagnostics());
	}
	diagramDetection() {
		return this.withNative((e) => qt(e.diagramDetection()));
	}
	codeActions() {
		return this.withNative((e) => e.codeActions());
	}
	completions(e) {
		return this.withNative((t) => t.completions(e.line, e.character));
	}
	hover(e) {
		return this.withNative((t) => t.hover(e.line, e.character));
	}
	documentSymbols() {
		return this.withNative((e) => e.documentSymbols());
	}
	searchDocumentSymbols(e) {
		return this.withNative((t) => t.searchDocumentSymbols(e));
	}
	definition(e) {
		return this.withNative((t) => t.definition(e.line, e.character));
	}
	references(e, t = !0) {
		return this.withNative((r) => r.references(e.line, e.character, t));
	}
	prepareRename(e) {
		return this.withNative((t) => t.prepareRename(e.line, e.character));
	}
	rename(e, t) {
		return this.withNative((r) => r.rename(e.line, e.character, t));
	}
	dispose() {
		const e = this.native;
		e && (this.native = null, G(this.runtimeState, () => e.free()));
	}
	withNative(e) {
		const t = this.native;
		if (!t) throw new Error("Merman editor session is disposed.");
		return G(this.runtimeState, () => e(t));
	}
};
function ps(e, t, r) {
	return R("editorDiagnostics", _().editorDiagnostics)(e, p(t), r);
}
function fs(e, t, r) {
	return qt(R("editorDiagramDetection", _().editorDiagramDetection)(e, p(t), r));
}
function _s(e, t, r) {
	return R("editorCodeActions", _().editorCodeActions)(e, p(t), r);
}
function gs(e, t, r, i) {
	return R("editorCompletions", _().editorCompletions)(e, t.line, t.character, r, p(i));
}
function ws(e, t, r, i) {
	return R("editorHover", _().editorHover)(e, t.line, t.character, r, p(i));
}
function ys(e, t, r) {
	return R("editorDocumentSymbols", _().editorDocumentSymbols)(e, t, p(r));
}
function Ss(e, t, r, i) {
	return R("editorSearchDocumentSymbols", _().editorSearchDocumentSymbols)(e, t, r, p(i));
}
function bs(e, t, r, i) {
	return R("editorDefinition", _().editorDefinition)(e, t.line, t.character, r, p(i));
}
function vs(e, t, r = !0, i, n) {
	return R("editorReferences", _().editorReferences)(e, t.line, t.character, r, i, p(n));
}
function Ms(e, t, r, i) {
	return R("editorPrepareRename", _().editorPrepareRename)(e, t.line, t.character, r, p(i));
}
function xs(e, t, r, i, n) {
	return R("editorRename", _().editorRename)(e, t.line, t.character, r, i, p(n));
}
function As() {
	const e = R("editorCompletionTriggerCharacters", _().editorCompletionTriggerCharacters)();
	if (!Array.isArray(e) || e.length === 0 || e.some((t) => typeof t != "string" || [...t].length !== 1)) throw new Error("Merman editor completion trigger characters are invalid.");
	return [...e];
}
function R(e, t) {
	if (!pt().capabilities.capability_ids.includes("editor") || t === void 0) throw new Error(`Merman ${e}() is not available in this artifact.`);
	return t;
}
function qt(e) {
	if (!Es(e)) throw new Error("Merman returned an invalid editor diagram detection result.");
	if (e.status === "unavailable" && e.validity === "unknown" && e.diagramType === null && e.syntaxId === null && e.effectiveLayoutId === null) return J;
	if (e.status !== "available" || e.validity !== "valid" && e.validity !== "recoverable-invalid" || typeof e.diagramType != "string" || !dt(e.diagramType) || typeof e.syntaxId != "string" || e.syntaxId.trim().length === 0 || typeof e.effectiveLayoutId != "string" || e.effectiveLayoutId.trim().length === 0) throw new Error("Merman returned an invalid editor diagram detection result.");
	return Object.freeze({
		status: e.status,
		validity: e.validity,
		diagramType: e.diagramType,
		syntaxId: e.syntaxId,
		effectiveLayoutId: e.effectiveLayoutId
	});
}
function Es(e) {
	if (e === null || typeof e != "object" || Array.isArray(e)) return !1;
	const t = Object.getPrototypeOf(e);
	return t === Object.prototype || t === null;
}
const Ht = new URL("/_astro/merman_wasm_bg-BPv_4W-8.wasm", "" + import.meta.url).href;
let Me;
function Cs() {
	return st(), Me ?? (Me = Ts()), Me;
}
async function Ts() {
	const e = await import("./merman_wasm-jzJD2hwZ.js");
	return {
		...e,
		default(t) {
			return e.default(t ?? { module_or_path: Ht });
		}
	};
}
const h = er(Cs, {
	initMerman: vr,
	getMerman: _,
	isMermanInitialized: Ar,
	analyze: bt,
	analyzeJson: ci,
	analysisFacts: vt,
	detectDiagramFacts: di,
	analyzeDocument: li,
	analyzeDocumentFacts: mi,
	validate: hi,
	runtimeCatalog: pt,
	themeCatalog: Er,
	supportedDiagrams: Cr,
	diagramFamilyCapabilities: ft,
	supportedThemes: Ir,
	transportApiVersion: _t,
	packageVersion: wt,
	lintRuleCatalog: pi,
	createRenderSession: Si,
	prepareSource: kt,
	materializeTheme: Tn,
	describeThemeSupport: In,
	exportThemePreset: Dn,
	renderSvg: ke,
	renderSvgResult: An,
	renderSvgResultWithTextMeasurer: En,
	svgPlanJson: Cn,
	edgeGeometryJson: Ot,
	edgeGeometryJsonWithTextMeasurer: Rn,
	renderSvgWithTextMeasurer: kn,
	layoutJsonWithTextMeasurer: $n,
	renderSvgElement: Jn,
	renderSvgToElement: Hn,
	parseJson: Lt,
	parseObject: Xn,
	layoutJson: Ft,
	layoutObject: Yn,
	edgeGeometryObject: Wn,
	mountDiagram: Zn,
	renderAscii: es,
	renderAsciiResult: ts,
	asciiSupportedDiagrams: rs,
	asciiCapabilities: Bt,
	asciiDiagrammaticDiagrams: is,
	createEditorSession: ms,
	editorDiagnostics: ps,
	editorDiagramDetection: fs,
	editorCodeActions: _s,
	editorCompletions: gs,
	editorHover: ws,
	editorDocumentSymbols: ys,
	editorSearchDocumentSymbols: Ss,
	editorDefinition: bs,
	editorReferences: vs,
	editorPrepareRename: Ms,
	editorRename: xs,
	editorCompletionTriggerCharacters: As
}, Ht, [
	"default",
	"analyze",
	"analyzeJson",
	"analysisFacts",
	"analyzeDocument",
	"analyzeDocumentFacts",
	"validate",
	"runtimeCatalog",
	"themeCatalog",
	"supportedDiagrams",
	"diagramFamilyCapabilities",
	"supportedThemes",
	"transportApiVersion",
	"packageVersion",
	"lintRuleCatalog",
	"RenderSession",
	"PreparedSource",
	"materializeTheme",
	"describeThemeSupport",
	"exportThemePreset",
	"renderSvg",
	"renderSvgResult",
	"renderSvgResultWithTextMeasurer",
	"svgPlanJson",
	"edgeGeometryJson",
	"edgeGeometryJsonWithTextMeasurer",
	"renderSvgWithTextMeasurer",
	"layoutJsonWithTextMeasurer",
	"parseJson",
	"layoutJson",
	"renderAscii",
	"renderAsciiResult",
	"asciiSupportedDiagrams",
	"asciiCapabilities",
	"EditorSession",
	"editorDiagnostics",
	"editorDiagramDetection",
	"editorCodeActions",
	"editorCompletions",
	"editorHover",
	"editorDocumentSymbols",
	"editorSearchDocumentSymbols",
	"editorDefinition",
	"editorReferences",
	"editorPrepareRename",
	"editorRename",
	"editorCompletionTriggerCharacters"
]);
function Is(e) {
	return st(), h.initMerman(e);
}
h.getMerman;
h.isMermanInitialized;
h.analyze;
h.analyzeJson;
h.analysisFacts;
h.detectDiagramFacts;
h.analyzeDocument;
h.analyzeDocumentFacts;
h.validate;
h.runtimeCatalog;
h.themeCatalog;
h.supportedDiagrams;
h.diagramFamilyCapabilities;
h.supportedThemes;
h.transportApiVersion;
h.packageVersion;
h.lintRuleCatalog;
h.createRenderSession;
h.prepareSource;
h.materializeTheme;
h.describeThemeSupport;
h.exportThemePreset;
const Ds = h.renderSvg;
h.renderSvgResult;
h.renderSvgResultWithTextMeasurer;
h.svgPlanJson;
h.edgeGeometryJson;
h.edgeGeometryJsonWithTextMeasurer;
h.renderSvgWithTextMeasurer;
h.layoutJsonWithTextMeasurer;
h.renderSvgElement;
h.renderSvgToElement;
h.parseJson;
h.parseObject;
h.layoutJson;
h.layoutObject;
h.edgeGeometryObject;
h.mountDiagram;
h.renderAscii;
h.renderAsciiResult;
h.asciiSupportedDiagrams;
h.asciiCapabilities;
h.asciiDiagrammaticDiagrams;
h.createEditorSession;
h.editorDiagnostics;
h.editorDiagramDetection;
h.editorCodeActions;
h.editorCompletions;
h.editorHover;
h.editorDocumentSymbols;
h.editorSearchDocumentSymbols;
h.editorDefinition;
h.editorReferences;
h.editorPrepareRename;
h.editorRename;
h.editorCompletionTriggerCharacters;
var Ws = "/_astro/merman_wasm_bg-BPv_4W-8.wasm";
self.onmessage = async ({ data: e }) => {
	try {
		await Is({ wasm: Ws });
		const t = e.dark ? "dark" : "light", r = e.codes.map((i) => {
			try {
				const n = Ds(i, {
					theme: {
						preset: "editor",
						appearance: t
					},
					svg: { pipeline: "parity" }
				});
				return yn(n), `data:image/svg+xml;charset=utf-8,${encodeURIComponent(n)}`;
			} catch {
				return null;
			}
		});
		self.postMessage({ value: r });
	} catch {
		self.postMessage({ error: "Mermaid 本地渲染器加载失败" });
	}
};
