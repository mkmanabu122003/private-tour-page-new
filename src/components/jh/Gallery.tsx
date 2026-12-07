interface GalleryProps {
  images: { src: string; alt: string; position?: string }[];
}

/** Photo mosaic: one large image and up to three smaller ones. */
export const Gallery = ({ images }: GalleryProps) => {
  const shown = images.slice(0, 4);
  if (shown.length < 2) return null;
  return (
    <div className={shown.length === 3 ? "jh-gallery jh-gallery--3" : "jh-gallery"}>
      {shown.map((img) => (
        <figure key={img.src}>
          <img src={img.src} alt={img.alt} loading="lazy" width={900} height={600} style={img.position ? { objectPosition: img.position } : undefined} />
        </figure>
      ))}
    </div>
  );
};
