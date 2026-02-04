import Image from './Image';

export type ImageType = {
    id: number;
    src: string;
    alt: string;
    title: string;
};

type Props = {
    data: ImageType[];
};

const ImageCarouselWrapper = ({ data }: Props) => {
    return (
        <div style={styles.carousel}>
            <div style={styles.track}>
                <>
                    <div style={styles.prev}>Prev</div>
                    {data.map((item) => (
                        <Image
                            key={item.id}
                            id={item.id}
                            src={item.src}
                            alt={item.alt}
                            title={item.title}
                        />
                    ))}
                    <div style={styles.next}>Next</div>
                </>
            </div>
        </div>
    );
};

export default ImageCarouselWrapper;

const styles = {
    carousel: {
        width: '100%',
        overflow: 'hidden',
        display: 'flex',
        justifyContent: 'center',
    },
    track: {
        width: '80%',
        display: 'flex',
        gap: '16px',
        overflowX: 'auto' as const,
        scrollSnapType: 'x mandatory' as const,
        scrollBehavior: 'smooth' as const,
    },
    prev: {
        position: 'absolute' as const,
        fontSize: '20px',
        top: '40%',
        background: 'black',
        color: 'white',
        borderRadius: '50%',
        padding: '18px',
        cursor:'pointer'
    },
    next: {
        position: 'absolute' as const,
        fontSize: '20px',
        top: '40%',
        background: 'black',
        color: 'white',
        borderRadius: '50%',
        padding: '18px',
        right: '12%',
         cursor:'pointer'
    }
};
