import Card from '../../common/Card/Card';

function CategoryCard({ title, image }) {
  return (
    <Card className="p-6 text-center cursor-pointer group">
      <div className="overflow-hidden rounded-full">
        <img
          src={image}
          alt={title}
          className="object-cover w-40 h-40 mx-auto transition duration-300 rounded-full group-hover:scale-110"
        />
      </div>

      <h3 className="mt-5 text-lg font-semibold text-slate-700">{title}</h3>
    </Card>
  );
}

export default CategoryCard;
