// Same commands and number count in every shape, so GSAP can morph between them.
const SHAPES = {
  bootcut: { ko: 134, ki: 108, ho: 157, hi: 105, y: 384 },
  baggy: { ko: 167, ki: 106, ho: 166, hi: 110, y: 384 },
  straight: { ko: 143, ki: 106, ho: 143, hi: 110, y: 384 },
  korean: { ko: 162, ki: 104, ho: 152, hi: 111, y: 352 },
};

// The numbers the fit panel draws its measuring lines and meters from.
export const shape = (fit) => SHAPES[fit];

export const trouser = (fit) => {
  const { ko, ki, ho, hi, y } = SHAPES[fit];
  return `M62 20 L138 20 C146 50 150 75 150 100 L${ko} 240 L${ho} ${y} L${hi} ${y} L${ki} 240 L100 132 L${200 - ki} 240 L${200 - hi} ${y} L${200 - ho} ${y} L${200 - ko} 240 L50 100 C50 75 54 50 62 20 Z`;
};
