type ImageCardProps = {
  src: string;
  alt: string;
  caption?: string;
};

export default function ImageCard({ src, alt, caption }: ImageCardProps) {
  return (
    <figure className="image-card">
      <img src={src} alt={alt} />
      {caption ? <figcaption>{caption}</figcaption> : null}
    </figure>
  );
}
