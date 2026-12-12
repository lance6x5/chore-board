import { Badge } from './Emblem.jsx';

const SIZES = { sm: 40, md: 52, lg: 76, xl: 112 };

/** A kid's round felt patch: their animal emblem stitched on their own colour. */
export default function Avatar({ kid, size = 'md' }) {
  return (
    <span className={`avatar avatar-${size}`} aria-hidden="true">
      <Badge value={kid.avatar} color={kid.color} size={SIZES[size] || SIZES.md} />
    </span>
  );
}
