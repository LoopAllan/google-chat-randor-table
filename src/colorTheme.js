'use strict';

/**
 * Tells a light theme from a dark one by the text color: Chat has no theme
 * class we can rely on, but its text is always dark on light or light on dark.
 * Pure: takes a computed color string, so it can be unit tested in isolation.
 */
(function (root) {
  // getComputedStyle gives "rgb(r, g, b)" / "rgba(r, g, b, a)", or the space-separated form.
  const RGB = /^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)/;
  // Relative luminance where black and white text have equal contrast (WCAG):
  // brighter text reads better on a dark surface.
  const LIGHT_TEXT_LUMINANCE = 0.179;

  function linearChannel(value) {
    const channel = value / 255;
    return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  }

  /** 'light' | 'dark', or null when the color is not in rgb() form (the table then keeps the bubble's color). */
  function themeOfTextColor(color) {
    const match = RGB.exec(color);
    if (match === null) {
      return null;
    }
    const [red, green, blue] = match.slice(1, 4).map((value) => linearChannel(Number(value)));
    const luminance = 0.2126 * red + 0.7152 * green + 0.0722 * blue;
    return luminance > LIGHT_TEXT_LUMINANCE ? 'dark' : 'light';
  }

  const api = { themeOfTextColor };
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  } else {
    root.MdTable = Object.assign(root.MdTable || {}, api);
  }
})(globalThis);
