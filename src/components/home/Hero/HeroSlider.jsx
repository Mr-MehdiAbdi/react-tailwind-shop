import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/pagination';

import HeroSlide from './HeroSlide';
import { heroSlides } from './heroData';

function HeroSlider() {
  return (
    <Swiper
      modules={[Pagination, Autoplay]}
      loop
      autoplay={{
        delay: 5000,
      }}
      pagination={{
        clickable: true,
      }}
    >
      {heroSlides.map((slide) => (
        <SwiperSlide key={slide.id}>
          <HeroSlide {...slide} />
        </SwiperSlide>
      ))}
    </Swiper>
  );
}

export default HeroSlider;
