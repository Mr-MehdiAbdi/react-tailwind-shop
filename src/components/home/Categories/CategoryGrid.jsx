import CategoryCard from './CategoryCard';
import { categories } from './categoryData';

function CategoryGrid() {
  return (
    <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
      {categories.map((category) => (
        <CategoryCard key={category.id} {...category} />
      ))}
    </div>
  );
}

export default CategoryGrid;
