/** A project shown in the home page gallery (section.xw). The items come from the API (see `src/lib/content.ts`). */
export type HomeProject = {
  title: string;
  /** Category line, e.g. "WooCommerce plugin · 2022". */
  meta: string;
  desc: string;
  /** Live site. */
  url: string;
  /** Screenshot under the cover (.hci). Extracted from the base64 data in the static index.html. */
  shot: string;
  shotAlt: string;
  /** Cover image laid over the screenshot (.hcc). */
  cover: string;
};
