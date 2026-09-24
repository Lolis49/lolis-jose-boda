export const EmbeddedMap=({ src, title }: { src: string; title: string }) =>{
  return (
    <div className="map-embed">
      <iframe
        src={src}
        title={title}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
    </div>
  );
}