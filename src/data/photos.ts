// Photography (Unsplash, hot-linked). Swap the IDs for your own photos when you have them,
// or put files in /public/images and use their paths instead.
export const PHOTOS = {
  heroJeep: "1516426122078-c23e76319801",
  acacia: "1516026672322-bc52d61a55d5",
  acacia2: "1547471080-7cc2caa01a7e",
  savannaSunset: "1523805009345-7448845a9e53",
  elephantPlains: "1535941339077-2dd1c7963098",
  elephantFront: "1557050543-4d5f4e07ef46",
  elephantGreen: "1549366021-9f761d450615",
  rhinos: "1547970810-dc1eac37d174",
  rhino: "1535338454770-8be927b5a00b",
  lion: "1546182990-dffeafbe841d",
  lions: "1507088164404-020d1e905959",
  leopard: "1456926631375-92c8ce872def",
  giraffe: "1580688106132-f7e0cc656284",
  mountains: "1613864309738-9102a9e22883",
  kili: "1505765050516-f72dcac9c60e",
  zanzibar: "1575999502951-4ab25b5ca889",
  underwater: "1559825481-12a05cc00344",
  coast: "1607444807093-eefb769187da",
  lodge: "1631551221140-97f450f8f25d",
  greenHills: "1586584525758-f63cd62475a6",
  crater: "1631182951500-226ee196e219",
  dhow: "1620896712848-d05411ec91ec",
} as const;

export type PhotoKey = keyof typeof PHOTOS;

export const img = (key: PhotoKey | string, w = 1600, q = 75) => {
  const id = (PHOTOS as Record<string, string>)[key] ?? key;
  if (id.startsWith("/") || id.startsWith("http")) return id;
  return `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=${q}`;
};

export const srcset = (key: PhotoKey | string, widths = [480, 800, 1200, 1600]) =>
  widths.map((w) => `${img(key, w)} ${w}w`).join(", ");
