import Container from '../../common/Container';
import SectionTitle from '../../common/SectionTitle';
import ProductCard from '../../product/ProductCard';
import { specialProducts } from '../../../data/homeData';

function ProductSlider() {
  return (
    <section className="py-16">
      <Container>
        <SectionTitle title="شگفت ویژه" />

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {specialProducts.map((product) => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>
      </Container>
    </section>
  );
}

export default ProductSlider;
