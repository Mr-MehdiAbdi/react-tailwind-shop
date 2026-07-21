import CategoryItem from './CategoryItem';
import { categories } from './categoryData';

function CategoryGrid() {
  return (
    <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
      {categories.map((category) => (
        <CategoryItem key={category.id} {...category} />
      ))}
    </div>
  );
}

export default CategoryGrid;
