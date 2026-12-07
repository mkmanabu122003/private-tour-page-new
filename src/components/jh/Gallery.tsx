interface GalleryProps {
  images: { src: string; alt: string; position?: string }[];
}

/** Photo mosaic: two side by side, or one large image and up to three smaller ones. */
export const Gallery = ({ images }: GalleryProps) => {
  const shown = images.slice(0, 4);
  if (shown.length < 2) return null;
  return (
    <div className={shown.length === 4 ? "jh-gallery" : `jh-gallery jh-gallery--${shown.length}`}>
      {shown.map((img) => (
        <figure key={img.src}>
          <img src={img.src} alt={img.alt} loading="lazy" width={900} height={600} style={img.position ? { objectPosition: img.position } : undefined} />
        </figure>
      ))}
    </div>
  );
};
