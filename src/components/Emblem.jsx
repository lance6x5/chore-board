// Embroidered emblems for chores, rewards and kids. Stored data keeps its original
// emoji values (so old backups still load); each emoji maps to a drawn emblem here.
// Emblems sit on a 32px grid and are stitched in currentColor.

const F = { fill: 'currentColor', stroke: 'none' };

const E = {
  // ---- Chores ----
  star: { label: 'Star', felt: 'sunflower', d: <path d="M16 5.5l3.1 6.4 7 .9-5.1 4.9 1.3 7-6.3-3.4-6.3 3.4 1.3-7L5.9 12.8l7-.9z" /> },
  bed: {
    label: 'Bed',
    felt: 'sky',
    d: (
      <>
        <path d="M5.5 9v16M5.5 20.5h21V25M13.5 20.5V15h9a4 4 0 0 1 4 4v1.5" />
        <rect x="7.8" y="15.5" width="4.4" height="4" rx="1.8" />
      </>
    ),
  },
  broom: {
    label: 'Broom',
    felt: 'sunflower',
    d: <path d="M24 5l-7.2 11.5M11.2 15.6l6.6 3.6-2.6 7.6c-3-.4-6.6-2.6-8.4-5zM10.4 24.2l2.6-4.2M14 25.8l2-4" />,
  },
  plate: {
    label: 'Plate',
    felt: 'tomato',
    d: (
      <>
        <circle cx="16" cy="16.5" r="6.5" />
        <circle cx="16" cy="16.5" r="3.2" />
        <path d="M5 6.5v5a2 2 0 0 0 4 0v-5M7 6.5v19.5M27 6.5c-2 1.6-2.6 5-2.6 9h2.6v10" />
      </>
    ),
  },
  basket: {
    label: 'Laundry basket',
    felt: 'sky',
    d: <path d="M5 14h22l-2.6 11.5H7.6zM9.5 14a6.5 6.5 0 0 1 13 0M11.5 14l1 11.5M16 14v11.5M20.5 14l-1 11.5M6 19h20" />,
  },
  dog: {
    label: 'Dog',
    felt: 'tomato',
    d: (
      <>
        <path d="M10 13.5c0-4 2.6-6.5 6-6.5s6 2.5 6 6.5V18c0 4-2.6 7-6 7s-6-3-6-7z" />
        <path d="M10 12C7 11.5 5.4 15 6 19c.6.9 2 .6 3.4-.8M22 12c3-.5 4.6 3 4 7-.6.9-2 .6-3.4-.8M16 20.6v1.6M14 23c1.2.8 2.8.8 4 0" />
        <circle cx="13.4" cy="15" r="1.3" style={F} />
        <circle cx="18.6" cy="15" r="1.3" style={F} />
        <path d="M14.4 18.6h3.2L16 20.4z" style={F} />
      </>
    ),
  },
  plant: {
    label: 'Plant',
    felt: 'grass',
    d: <path d="M9 19h14M10 19l1.5 7h9l1.5-7M16 19v-6.5M16 14c-.8-3.8-4.6-5.2-7.2-4.2.2 3 3.2 5 7.2 4.2zM16 12.5c.8-3.8 4.6-5.2 7.2-4.2-.2 3-3.2 5-7.2 4.2z" />,
  },
  trash: {
    label: 'Bin',
    felt: 'grass',
    d: <path d="M6.5 10h19M13 10V7h6v3M8.8 10l1.4 15.5h11.6L23.2 10M13.5 14v8M18.5 14v8" />,
  },
  tooth: {
    label: 'Tooth',
    felt: 'sky',
    d: <path d="M10.4 6.5c2 0 3 1 5.6 1s3.6-1 5.6-1c3 0 4.2 3 3.6 6-.5 2.8-1.6 4-2 7-.5 3.2-1 6-2.4 6-1.6 0-1.8-5-2.8-5h-.4c-1 0-1.2 5-2.8 5-1.4 0-1.9-2.8-2.4-6-.4-3-1.5-4.2-2-7-.6-3 .6-6 3.6-6z" />,
  },
  books: {
    label: 'Books',
    felt: 'tomato',
    d: (
      <>
        <rect x="5.5" y="8.5" width="5" height="17" rx="1" />
        <rect x="10.5" y="6" width="5.5" height="19.5" rx="1" />
        <path d="M18 9.6l4.6-1.3 4.2 16-4.6 1.3zM5.5 21.5h5M10.5 10h5.5M10.5 21.5h5.5" />
      </>
    ),
  },
  teddy: {
    label: 'Teddy bear',
    felt: 'sunflower',
    d: (
      <>
        <circle cx="10" cy="7.5" r="2.8" />
        <circle cx="22" cy="7.5" r="2.8" />
        <circle cx="16" cy="12.5" r="6" />
        <path d="M14.2 14.4c1 1 2.6 1 3.6 0M10.6 18.6c-2.6 1.6-3.6 4.6-2.6 7.4h16c1-2.8 0-5.8-2.6-7.4M13 26v-3.5h6V26" />
        <circle cx="13.8" cy="11.4" r="1.1" style={F} />
        <circle cx="18.2" cy="11.4" r="1.1" style={F} />
      </>
    ),
  },
  shower: {
    label: 'Shower',
    felt: 'sky',
    d: <path d="M8 26.5V9.5a3.5 3.5 0 0 1 3.5-3.5h3A3.5 3.5 0 0 1 18 9.5V11M12.5 15.5h11a5.5 5 0 0 0-11 0zM14.5 19.5l-.8 2M18 19.5v2.5M21.5 19.5l.8 2M16 24v1.5M20 24.5l.4 1.4" />,
  },
  backpack: {
    label: 'Backpack',
    felt: 'grass',
    d: <path d="M8.5 13a7.5 7.5 0 0 1 15 0v12a1.5 1.5 0 0 1-1.5 1.5H10A1.5 1.5 0 0 1 8.5 25zM13 6.5a3 3 0 0 1 6 0M8.5 15h15M12 19h8v4.5h-8z" />,
  },
  pan: {
    label: 'Frying pan',
    felt: 'tomato',
    d: (
      <>
        <circle cx="13" cy="17" r="7.5" />
        <path d="M19.6 13.4l7-4.4" />
        <circle cx="13" cy="17" r="2.6" style={F} />
      </>
    ),
  },
  car: {
    label: 'Car',
    felt: 'sky',
    d: (
      <>
        <path d="M5 21.5v-4.5l3-6h16l3 6v4.5zM10 16.5l1.8-3h8.4l1.8 3z" />
        <circle cx="10.5" cy="22" r="2.6" />
        <circle cx="21.5" cy="22" r="2.6" />
      </>
    ),
  },
  sponge: {
    label: 'Sponge',
    felt: 'sunflower',
    d: (
      <>
        <rect x="6.5" y="12" width="19" height="12.5" rx="3" />
        <path d="M6.5 17h19" />
        <circle cx="11" cy="7.5" r="2" />
        <circle cx="16.5" cy="5.8" r="1.3" />
        <circle cx="20.5" cy="8" r="1.6" />
        <circle cx="11" cy="21" r="1" style={F} />
        <circle cx="16" cy="20.5" r="1" style={F} />
        <circle cx="21" cy="21.2" r="1" style={F} />
      </>
    ),
  },

  // ---- Rewards ----
  gamepad: {
    label: 'Games',
    felt: 'sky',
    d: (
      <>
        <path d="M10.5 11h11a5 5 0 0 1 4.9 4.1l1 5.6a2.8 2.8 0 0 1-4.9 2.3L20 20.5h-8L9.5 23a2.8 2.8 0 0 1-4.9-2.3l1-5.6A5 5 0 0 1 10.5 11zM10.5 14.5v4M8.5 16.5h4" />
        <circle cx="20.5" cy="15.5" r="1.2" style={F} />
        <circle cx="23" cy="18" r="1.2" style={F} />
      </>
    ),
  },
  tv: {
    label: 'TV',
    felt: 'grass',
    d: (
      <>
        <rect x="5" y="10" width="22" height="14" rx="2.5" />
        <path d="M11.5 5l4.5 5 4.5-5M12 27h8" />
      </>
    ),
  },
  pizza: {
    label: 'Pizza',
    felt: 'sunflower',
    d: (
      <>
        <path d="M16 27L6 8.5c6.2-3 13.8-3 20 0zM7.6 11.5c5.4-2.4 11.4-2.4 16.8 0" />
        <circle cx="13.6" cy="14.5" r="1.6" style={F} />
        <circle cx="18.6" cy="16.5" r="1.6" style={F} />
        <circle cx="15.8" cy="21" r="1.3" style={F} />
      </>
    ),
  },
  icecream: {
    label: 'Ice cream',
    felt: 'tomato',
    d: <path d="M10.5 15.5l5.5 11 5.5-11M9.5 15.5a6.5 6.5 0 1 1 13 0zM12.4 18.5l6.4 3M19.6 18.5l-6.4 3M13 10.5c1.4-1.2 3.6-1.2 5 0" />,
  },
  clapper: {
    label: 'Movie',
    felt: 'sky',
    d: <path d="M6 13.5h20v12a1.5 1.5 0 0 1-1.5 1.5h-17A1.5 1.5 0 0 1 6 25.5zM6 13.5l-.9-4.2 19.2-4.2.9 4.2zM10.4 8.3l3 4.1M15.6 7.2l3 4.1M20.8 6.1l3 4.1M6 18h20" />,
  },
  slide: {
    label: 'Playground',
    felt: 'grass',
    d: <path d="M7 26.5V8.5M11.5 26.5V8.5M7 13h4.5M7 17.5h4.5M7 22h4.5M11.5 8.5h3.5c3 0 4 3 5.6 8 1.6 4.8 3 8 6.9 8.5M11.5 12.5h2.6c2.6 0 3.4 3 5 8 .8 2.5 1.6 4.6 2.8 6" />,
  },
  moon: {
    label: 'Bedtime',
    felt: 'sky',
    d: <path d="M19.5 6a10 10 0 1 0 7 14.6A8.2 8.2 0 0 1 19.5 6zM24 6.5l.8 1.7 1.7.8-1.7.8-.8 1.7-.8-1.7-1.7-.8 1.7-.8z" />,
  },
  gift: {
    label: 'Gift',
    felt: 'tomato',
    d: (
      <>
        <rect x="5" y="11" width="22" height="5" rx="1" />
        <path d="M6.8 16v10h18.4V16M16 11v15M16 11c-1.8-4-7-4.6-7-2s5 2 7 2zm0 0c1.8-4 7-4.6 7-2s-5 2-7 2z" />
      </>
    ),
  },

  // ---- Kids ----
  fox: {
    label: 'Fox',
    felt: 'tomato',
    d: (
      <>
        <path d="M5.5 6.5l5.5 5h10l5.5-5-1.2 9.5c-.6 5-4.4 8.6-9.3 9.8-4.9-1.2-8.7-4.8-9.3-9.8z" />
        <path d="M9.6 17c2.4 0 4.6 1.2 6.4 4.2 1.8-3 4-4.2 6.4-4.2" />
        <circle cx="12.6" cy="15" r="1.2" style={F} />
        <circle cx="19.4" cy="15" r="1.2" style={F} />
        <circle cx="16" cy="21.8" r="1.3" style={F} />
      </>
    ),
  },
  panda: {
    label: 'Panda',
    felt: 'grass',
    d: (
      <>
        <circle cx="9" cy="9.5" r="3.2" style={F} />
        <circle cx="23" cy="9.5" r="3.2" style={F} />
        <circle cx="16" cy="17" r="9" />
        <ellipse cx="12.4" cy="16" rx="2.2" ry="3" transform="rotate(-20 12.4 16)" style={F} />
        <ellipse cx="19.6" cy="16" rx="2.2" ry="3" transform="rotate(20 19.6 16)" style={F} />
        <circle cx="12.6" cy="15.6" r="0.9" className="cut" />
        <circle cx="19.4" cy="15.6" r="0.9" className="cut" />
        <path d="M14.8 20.4h2.4L16 21.6zM16 21.6v1.4" />
      </>
    ),
  },
  lion: {
    label: 'Lion',
    felt: 'sunflower',
    d: (
      <>
        <circle cx="16" cy="16" r="10.5" strokeWidth="3.6" strokeDasharray="3.2 2.2" />
        <circle cx="16" cy="16.5" r="6.5" />
        <circle cx="13.6" cy="15" r="1.1" style={F} />
        <circle cx="18.4" cy="15" r="1.1" style={F} />
        <path d="M14.7 18h2.6L16 19.4zM16 19.4c0 1.4-1 2-2 2M16 19.4c0 1.4 1 2 2 2" />
      </>
    ),
  },
  frog: {
    label: 'Frog',
    felt: 'grass',
    d: (
      <>
        <path d="M5 18.5c0-4.6 4.8-7.5 11-7.5s11 2.9 11 7.5S22 25.5 16 25.5 5 23 5 18.5z" />
        <circle cx="10.5" cy="10.5" r="3.6" />
        <circle cx="21.5" cy="10.5" r="3.6" />
        <circle cx="10.5" cy="10.5" r="1.4" style={F} />
        <circle cx="21.5" cy="10.5" r="1.4" style={F} />
        <path d="M10.5 19.5c3 2.6 8 2.6 11 0" />
      </>
    ),
  },
  octopus: {
    label: 'Octopus',
    felt: 'tomato',
    d: (
      <>
        <path d="M8 18a8 8 0 0 1 16 0v1.5H8zM9.5 19.5c0 3.4-3 3.6-3 6M13.2 19.5c0 3.4-.6 5.4-2 6.8M18.8 19.5c0 3.4.6 5.4 2 6.8M22.5 19.5c0 3.4 3 3.6 3 6" />
        <circle cx="13.2" cy="15" r="1.2" style={F} />
        <circle cx="18.8" cy="15" r="1.2" style={F} />
      </>
    ),
  },
  unicorn: {
    label: 'Unicorn',
    felt: 'sky',
    d: (
      <>
        <path d="M14 10.5 16 2l2 8.5M14.6 7.6l2.6-.8M15.2 5l1.6-.5" />
        <path d="M11 11.5l.4-4.5 3 3.5M21 11.5l-.4-4.5-3 3.5M11 11.5c-1.2 4-1 8.6.8 12 1 1.8 2.6 2.8 4.2 2.8s3.2-1 4.2-2.8c1.8-3.4 2-8 .8-12z" />
        <path d="M21.6 9.5c2.8.4 4.6 2.6 4.4 5.4-1.4-.6-2.4-.4-3.2.4M22.6 15.5c1.8.4 3 1.8 3 3.8-1.2-.4-2.2-.2-2.8.4" />
        <circle cx="13.8" cy="16" r="1.1" style={F} />
        <circle cx="18.2" cy="16" r="1.1" style={F} />
        <path d="M14.4 22h.4M17.2 22h.4" />
      </>
    ),
  },
  tiger: {
    label: 'Tiger',
    felt: 'sunflower',
    d: (
      <>
        <path d="M9.2 10.8 8 6.5l4.4 2M22.8 10.8 24 6.5l-4.4 2" />
        <circle cx="16" cy="17" r="9" />
        <path d="M16 8v3M12.8 8.6l1 2.6M19.2 8.6l-1 2.6M7.2 16.5h3M7.6 19.5l2.6-.6M24.8 16.5h-3M24.4 19.5l-2.6-.6M14.7 19.6h2.6L16 21zM16 21c0 1.2-.9 1.8-1.8 1.8M16 21c0 1.2.9 1.8 1.8 1.8" />
        <circle cx="13" cy="15.6" r="1.1" style={F} />
        <circle cx="19" cy="15.6" r="1.1" style={F} />
      </>
    ),
  },
  koala: {
    label: 'Koala',
    felt: 'sky',
    d: (
      <>
        <circle cx="8" cy="12" r="4.5" />
        <circle cx="24" cy="12" r="4.5" />
        <circle cx="16" cy="17" r="8" />
        <ellipse cx="16" cy="18.4" rx="2.3" ry="3.1" style={F} />
        <circle cx="12.6" cy="15" r="1.1" style={F} />
        <circle cx="19.4" cy="15" r="1.1" style={F} />
      </>
    ),
  },
  monkey: {
    label: 'Monkey',
    felt: 'tomato',
    d: (
      <>
        <circle cx="6.5" cy="16" r="3" />
        <circle cx="25.5" cy="16" r="3" />
        <circle cx="16" cy="15.5" r="9" />
        <path d="M10.4 17.6c0-3 3-4 5.6-2.2 2.6-1.8 5.6-.8 5.6 2.2s-2.4 5.6-5.6 5.6-5.6-2.6-5.6-5.6zM14 20c1.2 1 2.8 1 4 0" />
        <circle cx="13" cy="13" r="1.1" style={F} />
        <circle cx="19" cy="13" r="1.1" style={F} />
      </>
    ),
  },
  penguin: {
    label: 'Penguin',
    felt: 'sky',
    d: (
      <>
        <path d="M16 4.5c-4.8 0-7.8 4.8-7.8 11.5s2.4 10.5 7.8 10.5 7.8-3.8 7.8-10.5S20.8 4.5 16 4.5z" />
        <path d="M16 12c-2.8 0-4.6 3-4.6 7.2 0 3.4 1.8 5 4.6 5s4.6-1.6 4.6-5C20.6 15 18.8 12 16 12zM12 27h2.6M17.4 27H20" />
        <path d="M14.6 10.2h2.8L16 12z" style={F} />
        <circle cx="13.8" cy="8.6" r="1" style={F} />
        <circle cx="18.2" cy="8.6" r="1" style={F} />
      </>
    ),
  },
  dino: {
    label: 'Dinosaur',
    felt: 'grass',
    d: (
      <>
        <path d="M4.5 22.5c1.4-4 5-6 9.5-6h5V10.5c0-3 2-5 5-5s3.6 3 1.2 4.2l-2.2 1V20c0 1.4.8 2.5 2.5 2.5M4.5 22.5H22M10 22.5V26M15 22.5V26M20 22.5V26M13 16.5l1-2.4 1.6 2.4M17 16.5l1-2.4" />
        <circle cx="24.2" cy="8" r="1" style={F} />
      </>
    ),
  },
  bee: {
    label: 'Bee',
    felt: 'sunflower',
    d: (
      <>
        <ellipse cx="16" cy="19" rx="6" ry="7" />
        <ellipse cx="10.5" cy="10.5" rx="3.4" ry="2.4" transform="rotate(-30 10.5 10.5)" />
        <ellipse cx="21.5" cy="10.5" rx="3.4" ry="2.4" transform="rotate(30 21.5 10.5)" />
        <path d="M10.4 17h11.2M10.2 21h11.6M14 12.4 12.6 7.5M18 12.4l1.4-4.9M16 26v1.5" />
      </>
    ),
  },
  rocket: {
    label: 'Rocket',
    felt: 'tomato',
    d: (
      <>
        <path d="M16 4c4 3 6 8 5 14.5H11C10 12 12 7 16 4zM11 16l-4 4v4l4-3M21 16l4 4v4l-4-3M13.8 21.5 16 27l2.2-5.5" />
        <circle cx="16" cy="12" r="2.3" />
      </>
    ),
  },
  ball: {
    label: 'Ball',
    felt: 'grass',
    d: (
      <>
        <circle cx="16" cy="16" r="10.5" />
        <path d="M16 11.5l4.3 3.1-1.6 5h-5.4l-1.6-5z" style={F} />
        <path d="M16 11.5v-6M20.3 14.6l5.2-1.6M18.7 19.6l3.2 4.4M13.3 19.6l-3.2 4.4M11.7 14.6l-5.2-1.6" />
      </>
    ),
  },
  rainbow: {
    label: 'Rainbow',
    felt: 'sky',
    d: <path d="M4 23a12 12 0 0 1 24 0M8 23a8 8 0 0 1 16 0M12 23a4 4 0 0 1 8 0M3 26.5h6M23 26.5h6" />,
  },
  guitar: {
    label: 'Guitar',
    felt: 'tomato',
    d: (
      <>
        <path d="M17.4 14.6c1.6 2 .4 4.2-1.2 4.6 1 3.2-1 7-5.6 7.4-4.2.4-7-2.6-6.6-6.6.4-4.4 4.4-6.8 7.6-5.8.6-1.6 3.2-2.6 5.8-.6z" />
        <path d="M17 15l9-9M24.5 4.5l3 3M8.6 22.6l4-4" />
        <circle cx="11.4" cy="19.8" r="1.6" />
      </>
    ),
  },
};

// Emoji values stored in saved data -> emblem keys.
const BY_EMOJI = {
  '⭐': 'star', '🛏️': 'bed', '🛏': 'bed', '🧹': 'broom', '🍽️': 'plate', '🍽': 'plate', '🧺': 'basket', '🐶': 'dog',
  '🪴': 'plant', '🗑️': 'trash', '🗑': 'trash', '🦷': 'tooth', '📚': 'books', '🧸': 'teddy', '🚿': 'shower',
  '🎒': 'backpack', '🍳': 'pan', '🚗': 'car', '🧽': 'sponge',
  '🎮': 'gamepad', '📺': 'tv', '🍕': 'pizza', '🍦': 'icecream', '🎬': 'clapper', '🛝': 'slide', '🌙': 'moon', '🎁': 'gift',
  '🦊': 'fox', '🐼': 'panda', '🦁': 'lion', '🐸': 'frog', '🐙': 'octopus', '🦄': 'unicorn', '🐯': 'tiger', '🐨': 'koala',
  '🐵': 'monkey', '🐧': 'penguin', '🦖': 'dino', '🐝': 'bee', '🚀': 'rocket', '⚽': 'ball', '🌈': 'rainbow', '🎸': 'guitar',
};

export const FELTS = ['tomato', 'sunflower', 'grass', 'sky'];

/** Look up the emblem for a stored icon value. Unknown values fall back to the star. */
export function emblemFor(value) {
  const key = BY_EMOJI[value] || (E[value] ? value : null);
  return key ? { key, ...E[key] } : { key: 'star', ...E.star, unknown: true };
}

/** Plain-language name for an icon value, for labels and screen readers. */
export function emblemName(value) {
  return emblemFor(value).label;
}

/** The bare stitched emblem (32px grid), coloured by currentColor. */
export function EmblemGlyph({ value, size = 32, className = '' }) {
  const em = emblemFor(value);
  return (
    <svg
      className={`emblem ${className}`}
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {em.d}
    </svg>
  );
}

/**
 * Round embroidered merit badge: twill edge, felt centre, running stitch and the
 * emblem in thread. `felt` overrides the emblem's own colour (tomato, sunflower,
 * grass, sky) or pass `color` for a custom hex (kids' own colours).
 */
export function Badge({ value, felt, color, size = 120, className = '' }) {
  const em = emblemFor(value);
  const tone = felt || em.felt;
  const style = color ? { '--felt': color } : undefined;
  return (
    <svg
      className={`badge felt-${color ? 'custom' : tone} ${className}`}
      style={style}
      width={size}
      height={size}
      viewBox="0 0 120 120"
      aria-hidden="true"
      focusable="false"
    >
      <circle className="badge-edge" cx="60" cy="60" r="58" />
      <circle className="badge-twill" cx="60" cy="60" r="54.5" />
      <circle className="badge-felt" cx="60" cy="60" r="50" />
      <circle className="badge-nap" cx="60" cy="60" r="50" />
      <circle className="badge-stitch" cx="60" cy="60" r="43.5" />
      <g
        className="badge-emblem"
        transform="translate(28 28) scale(2)"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {em.d}
      </g>
    </svg>
  );
}

/** Gold star sticker with a die-cut white border. */
export function Sticker({ size = 44, className = '' }) {
  return (
    <svg className={`sticker ${className}`} width={size} height={size} viewBox="0 0 48 48" aria-hidden="true" focusable="false">
      <path
        className="sticker-cut"
        d="M24 3.5l6 12.3 13.5 1.9-9.8 9.5 2.3 13.4L24 34.3l-12 6.3 2.3-13.4-9.8-9.5L18 15.8z"
      />
      <path
        className="sticker-star"
        d="M24 7.5l4.9 10 11 1.6-8 7.8 1.9 11L24 32.7l-9.8 5.2 1.9-11-8-7.8 11-1.6z"
      />
      <path className="sticker-shine" d="M19.5 19.5l3.2-6.4M17 21.4l-4.6.7" />
    </svg>
  );
}

/** Shared SVG pattern for the felt nap, rendered once near the top of the app. */
export function FeltDefs() {
  return (
    <svg className="felt-defs" width="0" height="0" aria-hidden="true" focusable="false">
      <defs>
        <pattern id="felt-nap" width="6" height="6" patternUnits="userSpaceOnUse">
          <path d="M0 6L6 0M-1 1l2-2M5 7l2-2" stroke="currentColor" strokeWidth="0.6" opacity="0.5" />
          <circle cx="1.5" cy="4" r="0.5" fill="currentColor" opacity="0.6" />
          <circle cx="4.5" cy="1.5" r="0.4" fill="currentColor" opacity="0.5" />
        </pattern>
      </defs>
    </svg>
  );
}
