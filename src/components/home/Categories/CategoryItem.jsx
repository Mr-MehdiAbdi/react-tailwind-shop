function CategoryItem({ title, image }) {
  return (
    <button className="flex flex-col items-center gap-5 group" type="button">
      <div className="flex items-center justify-center w-40 h-40 transition-all duration-300 rounded-full bg-slate-100 group-hover:scale-105">
        <img
          src={image}
          alt={title}
          className="object-contain transition duration-300 h-28 group-hover:scale-110"
        />
      </div>

      <h3 className="typo-heading-sm font-medium text-slate-700">{title}</h3>
    </button>
  );
}

export default CategoryItem;
