import Header from '../../components/layout/Header';
import Hero from '../../components/home/Hero';
import Categories from '../../components/home/Categories';
import FeaturedProducts from '../../components/home/FeaturedProducts';
import OfferBanner from '../../components/home/OfferBanner';
import ProductSlider from '../../components/home/ProductSlider';
import Banner from '../../components/home/Banner';
import BestSeller from '../../components/home/BestSeller';
import FashionSection from '../../components/home/FashionSection';
import ShoeBanner from '../../components/home/ShoeBanner';
import Newsletter from '../../components/home/Newsletter';
import Footer from '../../components/layout/Footer';

function Home() {
  return (
    <div dir="rtl" className="bg-white text-slate-800">
      <Header />
      <Hero />
      <Categories />
      <FeaturedProducts />
      <OfferBanner />
      <ProductSlider />
      <Banner />
      <BestSeller />
      <FashionSection />
      <ShoeBanner />
      <Newsletter />
      <Footer />
    </div>
  );
}

export default Home;
