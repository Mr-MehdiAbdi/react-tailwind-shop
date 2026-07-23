import { useEffect, useMemo, useState } from 'react';
import Container from '../../common/Container';
import ProductCard from '../../product/ProductCard';
import { specialProducts } from '../../../data/homeData';

function toCountdownParts(totalSeconds) {
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return { days, hours, minutes, seconds };
}

function formatUnit(value) {
  return String(value).padStart(2, '0');
}

function ProductSlider() {
  const dealEndsAt = useMemo(() => Date.now() + (2 * 24 * 60 * 60 + 8 * 60 * 60) * 1000, []);
  const [remainingSeconds, setRemainingSeconds] = useState(() =>
    Math.max(0, Math.floor((dealEndsAt - Date.now()) / 1000))
  );
  const isExpired = remainingSeconds === 0;

  useEffect(() => {
    const intervalId = setInterval(() => {
      const nextValue = Math.max(0, Math.floor((dealEndsAt - Date.now()) / 1000));
      setRemainingSeconds(nextValue);
    }, 1000);

    return () => clearInterval(intervalId);
  }, [dealEndsAt]);

  const countdownItems = useMemo(() => {
    const { days, hours, minutes, seconds } = toCountdownParts(remainingSeconds);

    return [
      { label: 'روز', value: days },
      { label: 'ساعت', value: hours },
      { label: 'دقیقه', value: minutes },
      { label: 'ثانیه', value: seconds },
    ];
  }, [remainingSeconds]);

  return (
    <section className="py-16">
      <Container>
        <div className="flex flex-col items-center justify-between gap-5 mb-8 md:flex-row md:items-end">
          <div dir="rtl" className="space-y-1 text-center md:text-right">
            <h2 className="typo-section-title">فروش ویژه</h2>
          </div>

          <div dir="ltr" className="flex items-end gap-1.5">
            {countdownItems.map((item, index) => (
              <div key={item.label} className="flex items-end gap-1.5">
                <div className="flex flex-col items-center gap-1 w-14 sm:w-16">
                  <div className="flex h-12 w-full items-center justify-center rounded-xl bg-[#ff4f9e] text-white">
                    <span className="text-xl font-bold leading-none">{formatUnit(item.value)}</span>
                  </div>
                  <span className="typo-caption font-semibold">{item.label}</span>
                </div>

                {index < countdownItems.length - 1 && (
                  <span className="pb-5 text-lg font-bold leading-none text-[#ff4f9e]">:</span>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {specialProducts.map((product, index) => (
            <ProductCard key={product.id} {...product} specialLayout animationIndex={index} />
          ))}
        </div>
      </Container>
    </section>
  );
}

export default ProductSlider;
