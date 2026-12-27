/**
 * Tailwind classes for the design system, built from the same Figma exports as tokens.css, so a class name always
 * matches a Figma variable and its value always comes from the token (never a typed hex or px). Everything sits under
 * the `ds-` prefix, apart from the existing classes:
 *
 *   colour   bg-ds-primary-main  text-ds-text-secondary  border-ds-divider  bg-ds-background-paper-elevation-1
 *   spacing  p-ds-3  gap-ds-2-5  p-ds-inset-lg  gap-ds-gap-md          (spacing/* and density inset/gap)
 *   size     h-ds-height-control  h-ds-height-row-md  w-ds-icon-sm
 *   radius   rounded-ds-md          shadow   shadow-ds-02          font   font-ds  font-ds-mono
 */
import density from "./figma/Density.json";
import radius from "./figma/Radius.json";
import size from "./figma/Size.json";
import spacing from "./figma/Spacing.json";
import theme from "./figma/Theme.json";

interface Collection { variables: Array<{ name: string; codeSyntax: { WEB?: string } }> }

/** "var(--color-primary-main)" -> "--color-primary-main" */
const cssName = (web: string | undefined) => /^var\((--[a-z0-9-]+)\)$/.exec(web ?? "")?.[1] ?? null;

/** class key per variable: its CSS name without the given prefix (--color-primary-main -> ds-primary-main) */
function scale(collection: Collection, strip: RegExp, keep: (name: string) => boolean = () => true): Record<string, string> {
  const out: Record<string, string> = {};
  for (const v of collection.variables) {
    const name = cssName(v.codeSyntax.WEB);
    if (!name || !keep(name)) continue;
    out[`ds-${name.replace(strip, "")}`] = `var(${name})`;
  }
  return out;
}

/** Colours take Tailwind's opacity modifier (fill-ds-primary-main/25, bg-ds-background-default/60): each is the token
 *  mixed with transparent at <alpha-value>, 100 % without a modifier. A plain var() can't take one, so Tailwind dropped
 *  every such class without a word: the Zoning Envelope Section's podium and the Plan's tower drew solid black (an SVG
 *  shape with no fill), and the Program / Parking popups had no backdrop (2026-11-30, Quality Story: Section podium). */
const withAlpha = (colors: Record<string, string>): Record<string, string> =>
  Object.fromEntries(Object.entries(colors).map(([k, v]) => [k, `color-mix(in srgb, ${v} calc(<alpha-value> * 100%), transparent)`]));

export const dsColors = withAlpha(scale(theme as Collection, /^--color-/));
export const dsSpacing = {
  ...scale(spacing as Collection, /^--spacing-/),
  ...scale(density as Collection, /^--density-/, (n) => /^--density-(inset|gap)-/.test(n)),
};
export const dsSizes = {
  ...dsSpacing,
  ...scale(size as Collection, /^--/),
  ...scale(density as Collection, /^--density-/, (n) => /^--density-height-/.test(n)),
};
export const dsRadius = scale(radius as Collection, /^--radius-/);
export const dsShadows = {
  "ds-01": "var(--elevation-01)",
  "ds-02": "var(--elevation-02)",
  "ds-03": "var(--elevation-03)",
  "ds-04": "var(--elevation-04)",
};
export const dsFonts = {
  ds: ["var(--type-font-family)", "sans-serif"],
  "ds-mono": ["var(--type-font-family-mono)", "monospace"],
};
