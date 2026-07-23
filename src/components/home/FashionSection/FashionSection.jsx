import Container from '../../common/Container';
import SectionTitle from '../../common/SectionTitle';
import ProductCard from '../../product/ProductCard';
import { womenCollection } from '../../../data/homeData';

function FashionSection() {
  return (
    <section className="py-14">
      <Container>
        <SectionTitle title="فروش ویژه انواع لباس مجلسی" />

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {womenCollection.map((product, index) => (
            <ProductCard key={product.id} {...product} animationIndex={index} />
          ))}
        </div>
      </Container>
    </section>
  );
}

export default FashionSection;
