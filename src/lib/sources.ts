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
  { id: 'philschmid', name: 'Philipp Schmid', platform: '站点', url: 'https://philschmid.de' },
  { id: 'macanderson', name: 'Mac Anderson', platform: '站点', url: 'https://macanderson.com' },
  { id: 'maclulich', name: 'Jason MacLulich', platform: '站点', url: 'https://maclulich.com' },
];

export const SOURCE_BY_ID = Object.fromEntries(SOURCES.map((s) => [s.id, s]));
