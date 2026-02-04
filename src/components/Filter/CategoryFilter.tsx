type Category = {
  slug: string;
  name: string;
};

type Props = {
  categories: Category[];
  selected: string;
  onChange: (slug: string) => void;
};

const CategoryFilter = ({
  categories,
  selected,
  onChange,
}: Props) => {
  return (
    <div style={styles.container}>
      <button
        style={
          selected === ''
            ? styles.active
            : styles.btn
        }
        onClick={() => onChange('')}
      >
        All
      </button>

      {categories.map((cat) => (
        <button
          key={cat.slug}
          onClick={() => onChange(cat.slug)}
          style={
            selected === cat.slug
              ? styles.active
              : styles.btn
          }
        >
          {cat.name}
        </button>
      ))}
    </div>
  );
};

export default CategoryFilter;

const styles = {
  container: {
    display: 'flex',
    gap: '8px',
    overflowX: 'auto' as const,
    paddingBottom: '8px',
  },
  btn: {
    padding: '6px 12px',
    borderRadius: '16px',
    border: '1px solid #e5e7eb',
    background: '#fff',
    cursor: 'pointer',
    whiteSpace: 'nowrap' as const,
  },
  active: {
    padding: '6px 12px',
    borderRadius: '16px',
    border: '1px solid #2563eb',
    background: '#2563eb',
    color: '#fff',
    cursor: 'pointer',
    whiteSpace: 'nowrap' as const,
  },
};
