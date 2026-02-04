
import ImageCarouselWrapper from '../components/ImageCarousel/ImageCarouselWrapper'
const carouselImages = [
  {
    id: 1,
    src: "https://picsum.photos/id/1018/1000/600",
    alt: "Mountain landscape with lake",
    title: "Nature View"
  },
  {
    id: 2,
    src: "https://picsum.photos/id/1025/1000/600",
    alt: "Dog portrait",
    title: "Cute Dog"
  },
  {
    id: 3,
    src: "https://picsum.photos/id/1035/1000/600",
    alt: "Forest road",
    title: "Forest Path"
  },
  {
    id: 4,
    src: "https://picsum.photos/id/1041/1000/600",
    alt: "City skyline",
    title: "City Life"
  },
  {
    id: 5,
    src: "https://picsum.photos/id/1050/1000/600",
    alt: "Desert dunes",
    title: "Desert"
  }
];

const CarouselImages = () => {
  return (
    <ImageCarouselWrapper data={carouselImages}/>
  )
}

export default CarouselImages