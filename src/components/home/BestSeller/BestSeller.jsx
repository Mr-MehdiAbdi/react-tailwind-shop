import Container from '../../common/Container';
import SectionTitle from '../../common/SectionTitle';
import ProductCard from '../../product/ProductCard';
import { mostPopularProducts } from '../../../data/homeData';

function BestSeller() {
  return (
    <section className="py-14">
      <Container>
        <SectionTitle title="منتخب محصولات تخفیف دار" />

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {mostPopularProducts.map((product, index) => (
            <ProductCard key={product.id} {...product} animationIndex={index} />
          ))}
        </div>
      </Container>
    </section>
  );
}

export default BestSeller;
