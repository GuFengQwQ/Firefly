function l(e) {
	const a = e.regex, s = {
		className: "number",
		relevance: 0,
		variants: [{ begin: /([+-]+)?[\d]+_[\d_]+/ }, { begin: e.NUMBER_RE }]
	}, n = e.COMMENT();
	n.variants = [{
		begin: /;/,
		end: /$/
	}, {
		begin: /#/,
		end: /$/
	}];
	const i = {
		className: "variable",
		variants: [{ begin: /\$[\w\d"][\w\d_]*/ }, { begin: /\$\{(.*?)\}/ }]
	}, t = {
		className: "literal",
		begin: /\bon|off|true|false|yes|no\b/
	}, c = {
		className: "string",
		contains: [e.BACKSLASH_ESCAPE],
		variants: [
			{
				begin: "'''",
				end: "'''",
				relevance: 10
			},
			{
				begin: "\"\"\"",
				end: "\"\"\"",
				relevance: 10
			},
			{
				begin: "\"",
				end: "\""
			},
			{
				begin: "'",
				end: "'"
			}
		]
	}, r = {
		begin: /\[/,
		end: /\]/,
		contains: [
			n,
			t,
			i,
			c,
			s,
			"self"
		],
		relevance: 0
	}, o = a.either(/[A-Za-z0-9_-]+/, /"(\\"|[^"])*"/, /'[^']*'/);
	return {
		name: "TOML, also INI",
		aliases: ["toml"],
		case_insensitive: !0,
		illegal: /\S/,
		contains: [
			n,
			{
				className: "section",
				begin: /\[+/,
				end: /\]+/
			},
			{
				begin: a.concat(o, "(\\s*\\.\\s*", o, ")*", a.lookahead(/\s*=\s*[^#\s]/)),
				className: "attr",
				starts: {
					end: /$/,
					contains: [
						n,
						r,
						t,
						i,
						c,
						s
					]
				}
			}
		]
	};
}
export { l as default };
