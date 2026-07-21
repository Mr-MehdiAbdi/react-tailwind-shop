import Button from '../../common/Button';
import Container from '../../common/Container';
import { shoesHighlight } from '../../../data/homeData';

function ShoeBanner() {
  return (
    <section className="py-12">
      <Container>
        <article className="grid items-center gap-4 rounded-2xl border border-slate-100 bg-white p-6 md:grid-cols-[1fr_200px] md:p-10">
          <div className="space-y-3 text-center md:text-right">
            <p className="text-sm text-slate-500">{shoesHighlight.subtitle}</p>
            <h3 className="text-3xl font-black text-slate-900">{shoesHighlight.title}</h3>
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
