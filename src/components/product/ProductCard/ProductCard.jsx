import { FiHeart } from 'react-icons/fi';

function ProductCard({ title, category, price, oldPrice, discount, image }) {
  return (
    <article className="overflow-hidden rounded-2xl border border-slate-100 bg-white">
      <div className="relative bg-slate-50 p-5">
        <button
          type="button"
          className="absolute left-3 top-3 rounded-full p-2 text-slate-500 transition hover:bg-white hover:text-slate-900"
          aria-label="افزودن به علاقه مندی"
        >
          <FiHeart size={16} />
        </button>

        <img src={image} alt={title} className="mx-auto h-52 w-full max-w-[210px] object-contain" />
      </div>

      <div className="space-y-3 p-4">
        <div className="text-xs text-slate-500">{category}</div>
        <h3 className="line-clamp-1 text-sm font-medium text-slate-800">{title}</h3>

        <div className="flex items-center justify-between">
          <div className="text-lg font-extrabold text-slate-900">{price} تومان</div>
          <span className="rounded-full bg-emerald-600 px-2.5 py-1 text-xs font-semibold text-white">
            {discount}
          </span>
        </div>

        <div className="text-sm text-slate-400 line-through">{oldPrice} تومان</div>
      </div>
    </article>
  );
}

export default ProductCard;
