import { useNavigate } from "react-router-dom";
import "./product.css"
export type Product = {
    id: number;
    title: string;
    price: number;
    thumbnail: string;
};

type Props = {
    data: {
        products: Product[];
    };
};
const ProductCard = ({ data }: Props) => {
    const navigate = useNavigate()
    const handleViewBtn = (id:number) => {
        console.log("first")
        navigate(`/products/${id}`)
    }
    return (
        <ul className="product-grid">
            {data.products.map((product) => (
                <li key={product.id} className="product-card">
                    <img
                        src={product.thumbnail}
                        alt={product.title}
                        className="product-image"
                    />

                    <h3 className="product-title">{product.title}</h3>

                    <p className="product-price">₹ {product.price}</p>

                    <button
                        className="product-btn"
                        onClick={()=>handleViewBtn(product.id)}
                    >
                        View Details
                    </button>
                </li>
            ))}
        </ul>
    );
};

export default ProductCard;
