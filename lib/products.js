// Sample data, used until a database is connected. Prices are made up.
export const FITS = [
  { id: 'bootcut', name: 'Bootcut', line: 'Slim to the knee, opening over your shoe.' },
  { id: 'baggy', name: 'Baggy', line: 'Loose from hip to hem.' },
  { id: 'straight', name: 'Straight', line: 'One even width from thigh to ankle.' },
  { id: 'korean', name: 'Korean', line: 'High waist, wide drape, cropped at the ankle.' },
];
export const SIZES = [28, 30, 32, 34, 36];

export const photo = (id, w = 800) =>
  `https://images.unsplash.com/photo-${id}?w=${w}&h=${Math.round(w * 1.33)}&fit=crop&q=75`;

const p = (slug, name, fit, price, img, alt) => ({ slug, name, fit, price, img, alt: alt || img });

export const PRODUCTS = [
  p('canal-bootcut', 'Canal bootcut jeans', 'bootcut', 1899, '1725025214750-5d7bb6a3d44f'),
  p('pale-bootcut', 'Pale wash bootcut jeans', 'bootcut', 1999, '1753161923598-4fdc78cfdcba'),
  p('flare-street', 'Wide flare jeans', 'bootcut', 2199, '1682045060389-06026da6ecd7'),
  p('teal-baggy', 'Teal wash baggy jeans', 'baggy', 2299, '1774413511100-54f34b2912e5', '1774128089567-eeb0f6dbe3c4'),
  p('stitch-baggy', 'Contrast stitch baggy jeans', 'baggy', 2499, '1697677791984-5bb30a8a6a25', '1697677913862-ba6af4f2f024'),
  p('stone-baggy', 'Stone wash baggy jeans', 'baggy', 2199, '1739358930012-48f9e65cbc1a'),
  p('mid-straight', 'Mid blue straight jeans', 'straight', 1699, '1626596662792-12cdc7ecce71'),
  p('light-straight', 'Light blue straight jeans', 'straight', 1699, '1687276154629-d4acac547d55'),
  p('taupe-straight', 'Taupe straight trousers', 'straight', 1799, '1678274342617-09c13eefab9f'),
  p('black-pleat', 'Black pleated Korean trousers', 'korean', 1999, '1715624133436-d3d449d126ea'),
  p('wide-black', 'Wide black Korean trousers', 'korean', 2099, '1797339525138-2797c67c0966', '1797339525132-bddecc9f8cf3'),
  p('brown-drape', 'Brown drape Korean trousers', 'korean', 2199, '1793060519957-8bb5cbb6e412'),
];

// Kept apart from PRODUCTS so they still show when products come from the database.
// Sample copy: the client should replace it with real fabric and care details.
export const ABOUT = {
  'canal-bootcut': 'A classic mid blue that sits close to the knee and opens just enough to clear a boot or a chunky sneaker.',
  'pale-bootcut': 'Sun-faded and easygoing. Wear it with a tucked white tee and let the hem do the work.',
  'flare-street': 'The boldest flare in the range, made to swing when you walk. Keep the top half fitted.',
  'teal-baggy': 'A deep teal wash with room from hip to hem. Pairs well with a bright sweatshirt.',
  'stitch-baggy': 'Loose baggy legs picked out with contrast stitching, so the shape reads from across the street.',
  'stone-baggy': 'A soft stone wash that goes with almost anything. The everyday baggy.',
  'mid-straight': 'One clean line from thigh to ankle in mid blue. The pair to start with.',
  'light-straight': 'A lighter straight leg for warm days, simple enough to dress up or down.',
  'taupe-straight': 'A straight trouser in warm taupe for the days denim feels too casual.',
  'black-pleat': 'Sharp front pleats, a high waist and a cropped hem. Smart without trying hard.',
  'wide-black': 'Wide black legs that move as one piece. Best with a boxy shirt and loafers.',
  'brown-drape': 'A relaxed brown drape that falls softly and stops at the ankle, so your shoes show.',
};

export const rupees = (n) => '₹' + n.toLocaleString('en-IN');
