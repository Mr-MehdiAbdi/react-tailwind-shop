import Container from '../../common/Container/Container';
import SectionTitle from '../../common/SectionTitle/SectionTitle';
import CategoryGrid from './CategoryGrid';

function Categories() {
  return (
    <section className="py-20">
      <Container>
        <SectionTitle title="دسته‌بندی محصولات" subtitle="SHOP BY CATEGORY" />

        <CategoryGrid />
      </Container>
    </section>
  );
}

export default Categories;
