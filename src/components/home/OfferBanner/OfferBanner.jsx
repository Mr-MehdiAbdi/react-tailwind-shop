import Button from '../../common/Button';
import Container from '../../common/Container';
import { promoBanners } from '../../../data/homeData';

function OfferBanner() {
  return (
    <section className="py-6">
      <Container className="space-y-3">
        {promoBanners.map((banner, index) => (
          <article
            key={banner.id}
            dir="ltr"
            className="grid min-h-56 items-center overflow-hidden rounded-2xl bg-[#dbe3f0] px-6 md:min-h-64 md:grid-cols-[180px_minmax(0,1fr)_280px] md:px-10"
          >
            <Button
              variant="outline"
              size="sm"
              className="h-10 justify-self-start border-slate-500 px-9 py-0 text-base font-semibold text-slate-600"
            >
              خرید
            </Button>

            <div className="space-y-2 text-center text-slate-900" dir="rtl">
              <h3 className="text-3xl font-extrabold leading-tight md:text-4xl">{banner.title}</h3>
              <p className="text-lg font-medium text-slate-700 md:text-2xl">{banner.subtitle}</p>
            </div>

            <img
              src={banner.image}
              alt={banner.title}
              className={`mr-0 ml-auto hidden h-64 w-auto justify-self-end object-contain object-bottom md:block md:h-72 ${index === 0 ? 'md:translate-x-8' : ''}`}
            />
          </article>
        ))}
      </Container>
    </section>
  );
}

export default OfferBanner;
