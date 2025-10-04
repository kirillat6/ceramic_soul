module.exports = {
	plugins: {
		"postcss-pxtorem": {
			rootValue: 16,
			propList: ["*"],
			selectorBlackkList: [],
			replace: true,
			mediaQuery: true,
			minPixelValue: 0,
		},
	},
};
