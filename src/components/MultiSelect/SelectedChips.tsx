type Option = {
  label: string;
  value: string;
};

type Props = {
  values: string[];
  options: Option[];
  onRemove: (value: string) => void;
  placeholder: string;
};

const SelectedChips = ({
  values,
  options,
  onRemove,
  placeholder,
}: Props) => {
  if (values.length === 0) {
    return (
      <span style={{ color: '#9ca3af' }}>
        {placeholder}
      </span>
    );
  }

  return (
    <div style={styles.chips}>
      {values.map((val) => {
        const label = options.find(
          (o) => o.value === val
        )?.label;

        return (
          <span key={val} style={styles.chip}>
            {label}
            <button
              onClick={(e) => {
                e.stopPropagation();
                onRemove(val);
              }}
            >
              ×
            </button>
          </span>
        );
      })}
    </div>
  );
};

export default SelectedChips;

const styles = {
  container: {
    width: '280px',
    position: 'relative' as const,
  },
  control: {
    border: '1px solid #d1d5db',
    padding: '8px',
    borderRadius: '6px',
    display: 'flex',
    justifyContent: 'space-between',
    cursor: 'pointer',
    minHeight: '38px',
  },
  list: {
    position: 'absolute' as const,
    top: '110%',
    width: '100%',
    border: '1px solid #e5e7eb',
    borderRadius: '6px',
    background: '#fff',
    maxHeight: '200px',
    overflowY: 'auto' as const,
    zIndex: 10,
  },
  option: {
    padding: '8px',
    cursor: 'pointer',
    display: 'flex',
    gap: '8px',
  },
  chips: {
    display: 'flex',
    gap: '6px',
    flexWrap: 'wrap' as const,
  },
  chip: {
    background: '#e5e7eb',
    padding: '2px 6px',
    borderRadius: '12px',
    display: 'flex',
    gap: '4px',
    alignItems: 'center',
  },
};