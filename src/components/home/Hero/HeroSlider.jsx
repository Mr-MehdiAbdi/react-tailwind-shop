import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/pagination';

import HeroContent from './HeroContent';
import HeroImage from './HeroImage';
import { heroSlides } from './heroData';

function HeroSlider() {
  return (
    <Swiper
      modules={[Pagination, Autoplay]}
      pagination={{ clickable: true }}
      autoplay={{
        delay: 4000,
      }}
      loop
    >
      {heroSlides.map((slide) => (
        <SwiperSlide key={slide.id}>
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <HeroContent {...slide} />

            <HeroImage image={slide.image} title={slide.title} />
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}

export default HeroSlider;
