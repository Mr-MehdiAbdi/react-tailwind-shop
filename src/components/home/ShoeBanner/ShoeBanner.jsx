import Button from '../../common/Button';
import Container from '../../common/Container';
import { shoesHighlight } from '../../../data/homeData';

function ShoeBanner() {
  return (
    <section className="py-12">
      <Container>
        <article className="grid items-center gap-4 rounded-2xl border border-[#e6e6e6] bg-[#f6f6f6] p-6 md:grid-cols-[1fr_200px] md:p-10">
          <div className="space-y-3 text-center md:text-right">
            <p className="typo-subtle">{shoesHighlight.subtitle}</p>
            <h3 className="typo-heading-lg">{shoesHighlight.title}</h3>
            <Button variant="outline" size="sm" className="border-slate-400">
              خرید
            </Button>
          </div>

          <img
            src={shoesHighlight.image}
            alt={shoesHighlight.title}
            className="mx-auto h-36 w-auto object-contain"
          />
        </article>
      </Container>
    </section>
  );
}

export default ShoeBanner;
