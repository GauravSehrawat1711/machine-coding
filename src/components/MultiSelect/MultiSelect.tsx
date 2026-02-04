import { useEffect, useRef, useState } from 'react';
import OptionList from './OptionList';
import SelectedChips from './SelectedChips';

type Option = {
    label: string;
    value: string;
};

type Props = {
    options: Option[];
    value: string[];
    onChange: (values: string[]) => void;
    placeholder?: string;
};

const MultiSelect = ({
    options,
    value,
    onChange,
    placeholder = 'Select...',
}: Props) => {
    const [isOpen, setIsOpen] = useState(false);
    const toggleValue = (val: string) => {
        if (value.includes(val)) {
            onChange(value.filter((v) => v !== val));
        } else {
            onChange([...value, val]);
        }
    };

    return (
        <div style={styles.container}>
            <div
                style={styles.control}
                onClick={() => setIsOpen((o) => !o)}
            >
                <SelectedChips
                    values={value}
                    options={options}
                    onRemove={toggleValue}
                    placeholder={placeholder}
                />
                <span
                    style={{
                        transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                        transition: "transform 0.3s ease",
                    }}
                >
                    ▾
                </span>

            </div>

            {isOpen && (
                <OptionList
                    options={options}
                    selected={value}
                    onSelect={toggleValue}
                />
            )}
        </div>
    );
};

export default MultiSelect;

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
