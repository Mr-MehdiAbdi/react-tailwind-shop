import { FiHeart } from 'react-icons/fi';

function ProductCard({ title, category, price, oldPrice, discount, image, specialLayout = false }) {
  return (
    <article className="overflow-hidden bg-white border rounded-2xl border-slate-100">
      <div className="relative p-5 bg-slate-50">
        <button
          type="button"
          className="absolute p-2 transition rounded-full left-3 top-3 text-slate-500 hover:bg-white hover:text-slate-900"
          aria-label="افزودن به علاقه مندی"
        >
          <FiHeart size={20} />
        </button>

        <img src={image} alt={title} className="mx-auto h-52 w-full max-w-52.5 object-contain" />
      </div>

      <div className="p-4 space-y-3">
        {/* <div className="text-xs text-slate-500">{category}</div> */}
        <h3 className="text-sm font-medium line-clamp-1 text-slate-800">{title}</h3>

        {specialLayout ? (
          <div dir="rtl" className="flex items-start justify-between pt-1">
            <span className="rounded-full bg-[#059669] px-2.5 py-1 text-xs font-semibold text-white">
              {discount}
            </span>

            <div dir="ltr" className="flex flex-col items-start">
              <div className="text-lg font-extrabold text-slate-900">{price} تومان</div>
              <div className="text-sm line-through text-slate-400">{oldPrice} تومان</div>
            </div>
          </div>
        ) : (
          <>
            <div className="flex items-center justify-between">
              <div className="text-lg font-extrabold text-slate-900">{price} تومان</div>
              <span className="rounded-full bg-emerald-600 px-2.5 py-1 text-xs font-semibold text-white">
                {discount}
              </span>
            </div>

            <div className="text-sm line-through text-slate-400">{oldPrice} تومان</div>
          </>
        )}
      </div>
    </article>
  );
}

export default ProductCard;
