export type SourceMeta = {
  id: string;
  name: string;
  platform: 'X' | '站点';
  url: string;
};

export const SOURCES: SourceMeta[] = [
  { id: 'mattpocockuk', name: 'Matt Pocock', platform: 'X', url: 'https://x.com/mattpocockuk' },
  { id: 'antigravity', name: 'Antigravity', platform: 'X', url: 'https://x.com/antigravity' },
  { id: 'addyosmani', name: 'Addy Osmani', platform: 'X', url: 'https://x.com/addyosmani' },
  { id: 'sermakarevich', name: 'Sergii Makarevich', platform: 'X', url: 'https://x.com/sermakarevich' },
  { id: 'poteto', name: 'Lauren Tan / poteto', platform: 'X', url: 'https://x.com/poteto' },
  { id: 'simonw', name: 'Simon Willison', platform: 'X', url: 'https://x.com/simonw' },
  { id: 'theo', name: 'Theo', platform: 'X', url: 'https://x.com/theo' },
  { id: 'mitsuhiko', name: 'Armin Ronacher', platform: 'X', url: 'https://x.com/mitsuhiko' },
  { id: 'HamelHusain', name: 'Hamel Husain', platform: 'X', url: 'https://x.com/HamelHusain' },
  { id: 'dexhorthy', name: 'Dex Horthy', platform: 'X', url: 'https://x.com/dexhorthy' },
  { id: 'UberEng', name: 'Uber Engineering', platform: 'X', url: 'https://x.com/UberEng' },
  { id: 'ShopifyEng', name: 'Shopify Engineering', platform: 'X', url: 'https://x.com/ShopifyEng' },
  { id: 'AirbnbEng', name: 'Airbnb Engineering', platform: 'X', url: 'https://x.com/AirbnbEng' },
  { id: 'Meta_Engineers', name: 'Meta Engineers', platform: 'X', url: 'https://x.com/Meta_Engineers' },
  { id: 'ClaudeDevs', name: 'Claude Developers', platform: 'X', url: 'https://x.com/ClaudeDevs' },
  { id: 'GergelyOrosz', name: 'Gergely Orosz', platform: 'X', url: 'https://x.com/GergelyOrosz' },
  { id: 'GoogleCloudTech', name: 'Google Cloud Tech', platform: 'X', url: 'https://x.com/GoogleCloudTech' },
  { id: 'philschmid', name: 'Philipp Schmid', platform: '站点', url: 'https://philschmid.de' },
  { id: 'macanderson', name: 'Mac Anderson', platform: '站点', url: 'https://macanderson.com' },
  { id: 'maclulich', name: 'Jason MacLulich', platform: '站点', url: 'https://maclulich.com' },
  { id: 'netflixtechblog', name: 'Netflix TechBlog', platform: '站点', url: 'https://netflixtechblog.com' },
  { id: 'anthropic', name: 'Anthropic Engineering', platform: '站点', url: 'https://www.anthropic.com/engineering' },
  { id: 'stripe', name: 'Stripe.dev Blog', platform: '站点', url: 'https://stripe.dev/blog' },
  { id: 'github', name: 'GitHub Engineering', platform: '站点', url: 'https://github.blog/engineering/' },
  { id: 'linear', name: 'Linear Now', platform: '站点', url: 'https://linear.app/now' },
  { id: 'leaddev', name: 'LeadDev', platform: '站点', url: 'https://leaddev.com' },
  { id: 'martinfowler', name: 'Martin Fowler', platform: '站点', url: 'https://martinfowler.com' },
];

export const SOURCE_BY_ID = Object.fromEntries(SOURCES.map((s) => [s.id, s]));

export const SOURCE_COUNT = SOURCES.length;
export const X_SOURCE_COUNT = SOURCES.filter((s) => s.platform === 'X').length;
export const SITE_SOURCE_COUNT = SOURCES.filter((s) => s.platform === '站点').length;

export function listedSource(id: string): SourceMeta | undefined {
  return SOURCES.find((s) => s.id === id || s.id.toLowerCase() === id.toLowerCase());
}

/** `/sources/:id` only exists for the fixed table. Off-list DIGEST authors have no source page. */
export function listedSourcePath(id: string): string | undefined {
  const s = listedSource(id);
  return s ? `/sources/${s.id}` : undefined;
}
