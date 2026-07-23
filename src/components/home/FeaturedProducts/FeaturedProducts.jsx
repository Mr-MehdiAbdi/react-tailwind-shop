import Container from '../../common/Container';
import SectionTitle from '../../common/SectionTitle';
import ProductCard from '../../product/ProductCard';
import { featuredProducts } from '../../../data/homeData';

function FeaturedProducts() {
  return (
    <section className="py-16">
      <Container>
        <SectionTitle title="پرفروش ترین ها" />

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featuredProducts.map((product, index) => (
            <ProductCard key={product.id} {...product} animationIndex={index} />
          ))}
        </div>
      </Container>
    </section>
  );
}

export default FeaturedProducts;
