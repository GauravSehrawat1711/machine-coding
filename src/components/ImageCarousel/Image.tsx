import type { ImageType } from './ImageCarouselWrapper';

const Image = ({ title, alt, src }: ImageType) => {
  return (
    <div style={styles.slide}>
      <img src={src} alt={alt} style={styles.image} />
      <div style={styles.caption}>{title}</div>
    </div>
  );
};

export default Image;

const styles = {
  slide: {
    minWidth: '100%',            // 🔑 CRITICAL: one slide per view
    height: '500px',
    scrollSnapAlign: 'center' as const,
    borderRadius: '12px',
    overflow: 'hidden',
    backgroundColor: '#000',
    boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
    display: 'flex',
    flexDirection: 'column' as const,
  },
  image: {
    width: '100%',
    height: '450px',
    objectFit: 'cover' as const,
  },
  caption: {
    color: '#fff',
    background: 'rgba(0,0,0,0.6)',
    padding: '8px',
    textAlign: 'center' as const,
    fontSize: '14px',
  },
};
