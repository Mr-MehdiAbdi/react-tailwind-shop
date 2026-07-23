import Container from '../../common/Container';
import { featuredCollection } from '../../../data/homeData';

function Banner() {
  const [highlightText, ...restTitleParts] = featuredCollection.title.split(' ');
  const normalTitle = restTitleParts.join(' ');

  return (
    <section className="py-10">
      <Container>
        <article className="overflow-hidden rounded-2xl bg-slate-100">
          <div className="flex flex-col items-center px-6 pt-8 md:px-12 md:pt-10">
            <h3 className="typo-banner-title text-center">
              <span className="font-black">{highlightText}</span>{' '}
              <span className="font-medium">{normalTitle}</span>
            </h3>

            <img
              src={featuredCollection.image}
              alt={featuredCollection.title}
              className="object-contain w-auto h-64 mt-5 md:mt-7 md:h-96"
            />
          </div>
        </article>
      </Container>
    </section>
  );
}

export default Banner;
