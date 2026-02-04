type Option = {
  label: string;
  value: string;
};

type Props = {
  options: Option[];
  selected: string[];
  onSelect: (value: string) => void;
};

const OptionList = ({
  options,
  selected,
  onSelect,
}: Props) => {
  return (
    <ul style={styles.list}>
      {options.map((opt) => (
        <li
          key={opt.value}
          style={{
            ...styles.option,
            background: selected.includes(opt.value)
              ? '#e0f2fe'
              : '#fff',
          }}
          onClick={() => onSelect(opt.value)}
        >
          <input
            type="checkbox"
            checked={selected.includes(opt.value)}
            readOnly
          />
          {opt.label}
        </li>
      ))}
    </ul>
  );
};

export default OptionList;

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