type Option = {
    label: string;
    value: string;
}

type FormInputProps = {
    type: 'text' | 'email' | 'select' | 'checkbox';
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
    options?: Option[];
};

const FormInput = ({
    type,
    value,
    onChange,
    placeholder,
    options = [],
}: FormInputProps) => {
    if (type === 'select') {
        return (
            <select
                value={value}
                onChange={(e) => onChange(e.target.value)}
                style={styles.input}
            >
                <option value="">Select</option>
                {options.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                        {opt.label}
                    </option>
                ))}
            </select>
        );
    }

    return (
        <input
            type={type}
            value={value}
            placeholder={placeholder}
            onChange={(e) => onChange(e.target.value)}
            style={styles.input}
        />
    );
};

export default FormInput;

const styles = {
    input: {
        padding: '8px 12px',
        borderRadius: '6px',
        border: '1px solid #d1d5db',
        width: '240px',
    },
};
