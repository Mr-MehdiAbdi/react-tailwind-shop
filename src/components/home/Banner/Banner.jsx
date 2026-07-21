import Container from '../../common/Container';
import { featuredCollection } from '../../../data/homeData';

function Banner() {
  return (
    <section className="py-10">
      <Container>
        <article className="overflow-hidden rounded-2xl bg-slate-100">
          <div className="grid items-center gap-6 px-6 py-6 md:grid-cols-2 md:px-12">
            <div className="space-y-2 text-center md:text-right">
              <p className="text-sm text-slate-500">پیشنهاد ویژه</p>
              <h3 className="text-3xl font-black text-slate-900">{featuredCollection.title}</h3>
            </div>

            <img
              src={featuredCollection.image}
              alt={featuredCollection.title}
              className="mx-auto h-52 w-auto object-contain"
            />
          </div>
        </article>
      </Container>
    </section>
  );
}

export default Banner;
