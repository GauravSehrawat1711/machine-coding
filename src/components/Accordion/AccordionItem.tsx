type Props = {
  title: string;
  isOpen: boolean;
  onToggle: () => void;
  children: React.ReactNode;
};

const AccordionItem = ({
  title,
  isOpen,
  onToggle,
  children,
}: Props) => {
  return (
    <div style={styles.item}>
      <button
        onClick={onToggle}
        style={styles.header}
        aria-expanded={isOpen}
      >
        {title}
        <span>{isOpen ? '−' : '+'}</span>
      </button>

      {isOpen && (
        <div style={styles.content}>
          {children}
        </div>
      )}
    </div>
  );
};

export default AccordionItem;
const styles = {
  item: {
    border: '1px solid #e5e7eb',
    borderRadius: '8px',
    marginBottom: '8px',
    overflow: 'hidden',
  },
  header: {
    width: '100%',
    padding: '12px 16px',
    background: '#f9fafb',
    border: 'none',
    cursor: 'pointer',
    display: 'flex',
    justifyContent: 'space-between',
    fontSize: '16px',
    fontWeight: 500,
  },
  content: {
    padding: '16px',
    background: '#fff',
    color: '#374151',
  },
};
