type ButtonVariant = 'primary' | 'secondary' | 'danger';
type ButtonSize = 'sm' | 'md' | 'lg';

type ButtonProps = {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: ButtonVariant;
  size?: ButtonSize;
  disabled?: boolean;
  loading?: boolean;
  type?: 'button' | 'submit' | 'reset';
};

const Button = ({
  children,
  onClick,
  variant = 'primary',
  size = 'md',
  disabled = false,
  loading = false,
  type = 'button',
}: ButtonProps) => {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      style={{
        ...styles.base,
        ...styles.variant[variant],
        ...styles.size[size],
        opacity: disabled || loading ? 0.6 : 1,
        cursor: disabled || loading ? 'not-allowed' : 'pointer',
      }}
    >
      {loading ? 'Loading...' : children}
    </button>
  );
};

export default Button;
const styles = {
  base: {
    border: 'none',
    borderRadius: '6px',
    fontWeight: 500,
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '6px',
  },
  variant: {
    primary: {
      backgroundColor: '#2563eb',
      color: '#fff',
    },
    secondary: {
      backgroundColor: '#e5e7eb',
      color: '#111827',
    },
    danger: {
      backgroundColor: '#dc2626',
      color: '#fff',
    },
  },
  size: {
    sm: {
      padding: '6px 10px',
      fontSize: '12px',
    },
    md: {
      padding: '8px 14px',
      fontSize: '14px',
    },
    lg: {
      padding: '10px 18px',
      fontSize: '16px',
    },
  },
};
