import { useNavigate } from 'react-router-dom';


type CardProps = {
  title: string;
  route: string;
  isComplete: boolean
};

const Card = ({ title, route, isComplete }: CardProps) => {
  const navigate = useNavigate();

  return (
    <div style={{
      ...styles.card,
      ...(isComplete ? styles.completedCard : {}),
    }}
      onClick={() => navigate(route)}>
      <h3 style={styles.title}>{title}</h3>
    </div>
  );
};

export default Card;

const styles = {
  card: {
    padding: '20px',
    borderRadius: '12px',
    border: '1px solid #e5e7eb',
    cursor: 'pointer',
    transition: 'transform 0.2s, box-shadow 0.2s',
  },
  title: {
    marginBottom: '12px',
    fontSize: '18px',
    fontWeight: 600,
    textAlign: 'center' as const
  },
    completedCard: {
    backgroundColor: "#132b56",
    color: "#f3f4f6",
  },
};
