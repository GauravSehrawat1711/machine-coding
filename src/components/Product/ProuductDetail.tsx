import { useParams, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { fetchProductById } from '../../api/product';


const ProductDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const { data, isLoading, isError } = useQuery({
    queryKey: ['product', id],
    queryFn: () => fetchProductById(id!),
    enabled: !!id,
  });

  if (isLoading) {
    return <p style={styles.center}>Loading product...</p>;
  }

  if (isError) {
    return <p style={styles.center}>Failed to load product</p>;
  }

  return (
    <div style={styles.container}>
      <button style={styles.backBtn} onClick={() => navigate(-1)}>
        ← Back
      </button>

      <div style={styles.card}>
        <img
          src={data.thumbnail}
          alt={data.title}
          style={styles.image}
        />

        <div style={styles.content}>
          <h2 style={styles.title}>{data.title}</h2>
          <p style={styles.description}>{data.description}</p>

          <div style={styles.meta}>
            <span>💰 ₹{data.price}</span>
            <span>⭐ {data.rating}</span>
            <span>📦 Stock: {data.stock}</span>
          </div>

          <span style={styles.category}>
            {data.category.toUpperCase()}
          </span>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;

const styles = {
  container: {
    maxWidth: '900px',
    margin: '0 auto',
    padding: '24px',
  },
  center: {
    textAlign: 'center' as const,
    marginTop: '40px',
  },
  backBtn: {
    marginBottom: '16px',
    background: 'none',
    border: 'none',
    color: '#2563eb',
    cursor: 'pointer',
    fontSize: '14px',
  },
  card: {
    display: 'flex',
    gap: '24px',
    border: '1px solid #e5e7eb',
    borderRadius: '12px',
    padding: '20px',
    backgroundColor: '#fff',
  },
  image: {
    width: '280px',
    height: '280px',
    objectFit: 'cover' as const,
    borderRadius: '8px',
  },
  content: {
    flex: 1,
  },
  title: {
    fontSize: '22px',
    fontWeight: 600,
    marginBottom: '8px',
  },
  description: {
    color: '#4b5563',
    marginBottom: '16px',
  },
  meta: {
    display: 'flex',
    gap: '16px',
    marginBottom: '12px',
    fontSize: '14px',
  },
  category: {
    display: 'inline-block',
    padding: '4px 10px',
    backgroundColor: '#eff6ff',
    color: '#2563eb',
    borderRadius: '6px',
    fontSize: '12px',
    fontWeight: 500,
  },
};
