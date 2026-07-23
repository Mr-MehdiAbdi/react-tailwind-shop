import { FiHeart } from 'react-icons/fi';

function ProductCard({ title, category, price, oldPrice, discount, image, specialLayout = false }) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-[#e6e6e6] bg-[#f6f6f6] transition-transform duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_16px_38px_rgba(15,23,42,0.11)]">
      <div className="relative bg-[#f6f6f6] p-5">
        <button
          type="button"
          className="absolute left-3 top-3 rounded-full p-2 text-slate-500 transition-all duration-300 hover:-translate-y-0.5 hover:bg-white hover:text-slate-900"
          aria-label="افزودن به علاقه مندی"
        >
          <FiHeart size={20} />
        </button>

        <img
          src={image}
          alt={title}
          className="mx-auto h-52 w-full max-w-52.5 object-contain transition-transform duration-500 ease-out group-hover:scale-105"
        />
      </div>

      <div className="space-y-3 bg-[#f6f6f6] p-4">
        <div className="typo-caption">{category}</div>
        <h3 className="font-medium typo-body line-clamp-1 text-slate-800">{title}</h3>

        {specialLayout ? (
          <div dir="rtl" className="flex items-start justify-between pt-1">
            <span className="rounded-full bg-[#ff4f9e] px-2.5 py-1 text-xs font-semibold text-white">
              {discount}
            </span>

            <div dir="ltr" className="flex flex-col items-start">
              <div className="typo-price">{price} تومان</div>
              <div className="typo-old-price">{oldPrice} تومان</div>
            </div>
          </div>
        ) : (
          <>
            <div className="flex items-center justify-between">
              <div className="typo-price">{price} تومان</div>
              <span className="rounded-full bg-emerald-600 px-2.5 py-1 text-xs font-semibold text-white">
                {discount}
              </span>
            </div>

            <div className="typo-old-price">{oldPrice} تومان</div>
          </>
        )}
      </div>
    </article>
  );
}

export default ProductCard;
