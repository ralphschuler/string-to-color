const utf8 = new TextEncoder();

/**
 * Return a stable lowercase six-digit RGB value without a CSS prefix.
 * NFC means canonically equivalent Unicode strings share a color.
 * The mapping is for display, not for IDs or security; collisions are possible.
 */
export function stringToHex(text: string): string {
  if (typeof text !== 'string') throw new TypeError('Expected a string');

  let hash = 0x811c9dc5;
  for (const byte of utf8.encode(text.normalize('NFC'))) {
    hash = Math.imul(hash ^ byte, 0x01000193);
  }

  return (hash & 0xffffff).toString(16).padStart(6, '0');
}

/** Return a CSS-ready color in the form #rrggbb. */
export function stringToColor(text: string): `#${string}` {
  return `#${stringToHex(text)}`;
}
