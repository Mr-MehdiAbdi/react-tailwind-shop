import Button from '../../common/Button';
import Container from '../../common/Container';
import { promoBanners } from '../../../data/homeData';

function OfferBanner() {
  return (
    <section className="space-y-4 py-6">
      <Container className="space-y-4">
        {promoBanners.map((banner) => (
          <article
            key={banner.id}
            className="grid min-h-[180px] items-center overflow-hidden rounded-2xl bg-slate-200 px-6 md:grid-cols-[140px_1fr_200px]"
          >
            <Button variant="outline" size="sm" className="justify-self-start border-slate-400">
              خرید
            </Button>

            <div className="space-y-1 text-center md:text-right">
              <p className="text-sm text-slate-500">{banner.subtitle}</p>
              <h3 className="text-2xl font-black text-slate-800">{banner.title}</h3>
            </div>

            <img
              src={banner.image}
              alt={banner.title}
              className="mr-auto hidden h-44 w-auto object-contain md:block"
            />
          </article>
        ))}
      </Container>
    </section>
  );
}

export default OfferBanner;
