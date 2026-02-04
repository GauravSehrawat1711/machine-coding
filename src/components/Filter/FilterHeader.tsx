import CategoryFilter from './CategoryFilter';
import SearchBar from '../Search/SearchBar';
import type { Category } from '../../api/product';

type Props = {
  categories: Category[];
  selectedCategory: string;
  onCategoryChange: (slug: string) => void;
  search: string;
  onSearchChange: (value: string) => void;
};

const FilterHeader = ({
  categories,
  selectedCategory,
  onCategoryChange,
  search,
  onSearchChange,
}: Props) => {
  return (
    <div style={styles.container}>
      <CategoryFilter
        categories={categories}
        selected={selectedCategory}
        onChange={onCategoryChange}
      />
      {!selectedCategory && <SearchBar
        search={search}
        onSearchChange={onSearchChange}
      />}

    </div>
  );
};

export default FilterHeader;

const styles = {
  container: {
    marginBottom: '16px',
  },
};
