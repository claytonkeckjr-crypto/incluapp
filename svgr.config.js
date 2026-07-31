/**
 * SVGR settings for react-native-svg-transformer.
 *
 * The placeholder art in `assets/design` fills itself with a `<pattern>`.
 * SVGO's default `cleanupIds` pass minifies every id down to `a`, so several
 * placeholders on one screen end up pointing at the same definition and all but
 * the first render blank. Keeping the authored ids (which are unique per file)
 * keeps each pattern bound to its own SVG.
 */
module.exports = {
  svgoConfig: {
    plugins: [
      {
        name: 'preset-default',
        // removeViewBox must stay off too, or the art can no longer be scaled
        // to the box it is rendered into.
        params: { overrides: { cleanupIds: false, removeViewBox: false } },
      },
    ],
  },
};
