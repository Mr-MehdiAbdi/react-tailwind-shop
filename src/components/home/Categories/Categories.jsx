import Container from '../../common/Container';
import SectionTitle from '../../common/SectionTitle';
import CategoryGrid from './CategoryGrid';

function Categories() {
  return (
    <section className="py-24">
      <Container>
        <SectionTitle title="دسته بندی محصولات" />

        <CategoryGrid />
      </Container>
    </section>
  );
}

export default Categories;
