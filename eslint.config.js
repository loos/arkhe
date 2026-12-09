const defaultConfig = require( '@wordpress/scripts/config/eslint.config.cjs' );

module.exports = [
	{
		ignores: [ 'src/js/plugin/**', 'dist/**', 'assets/**' ],
	},

	...defaultConfig,

	{
		languageOptions: {
			globals: {
				alert: false,
				document: false,
				console: false,
				fetch: false,
				location: false,
				IntersectionObserver: false,
				IntersectionObserverEntry: false,
				navigator: false,
				requestAnimationFrame: false,
			},
		},

		rules: {
			// webpack の alias（@js）を ESLint 側で解決できないため
			'import/no-unresolved': 'off',
			// @wordpress/* は WordPress 本体が提供し、package.json には入れないため
			'import/no-extraneous-dependencies': 'off',

			'@wordpress/no-unsafe-wp-apis': 'off',
			'@wordpress/no-global-event-listener': 'off',

			// jsdoc関連
			'jsdoc/require-param': 0, //Docコメントなくてもエラーにしない
			'jsdoc/require-param-type': 0, //Docコメントの書き方についてとやかくいわせない
			'jsdoc/check-access': 0,
			'jsdoc/check-property-names': 0,
			'jsdoc/empty-tags': 0,
			'jsdoc/require-property': 0,
			'jsdoc/require-property-description': 0,
			'jsdoc/require-property-name': 0,
			'jsdoc/require-property-type': 0,
			'jsdoc/check-tag-names': 0,

			// document.activeElementにエラー出さない
			'@wordpress/no-global-active-element': 'off',
		},
	},
];
