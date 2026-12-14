export default function ImageSlot({ src, alt, label, className = '', rounded, circle }) {
  const shapeClass = circle ? 'image-slot--circle' : rounded ? 'image-slot--rounded' : '';

  if (src) {
    return <img className={`${shapeClass} ${className}`} src={src} alt={alt} />;
  }

  return (
    <div className={`image-slot ${shapeClass} ${className}`}>
      <span>{label || alt || 'Image coming soon'}</span>
    </div>
  );
}
