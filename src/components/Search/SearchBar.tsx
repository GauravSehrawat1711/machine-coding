import FormInput from '../Form/FormInput';

type SearchBarProps = {
  search: string;
  onSearchChange: (value: string) => void;
};

const SearchBar = ({ search, onSearchChange }: SearchBarProps) => {
  return (
    <div style={styles.container}>
      <FormInput
        type="text"
        value={search}
        placeholder="Search products..."
        onChange={onSearchChange}
      />
    </div>
  );
};

export default SearchBar;
const styles = {
  container: {
    marginBottom: '16px',
  },
};
