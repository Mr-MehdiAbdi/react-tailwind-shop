import Button from '../../common/Button';

function HeroSlide({ title, image, button }) {
  return (
    <div className="grid min-h-[420px] items-center bg-slate-600 lg:grid-cols-2">
      <div className="flex justify-center order-2 lg:order-1">
        <img src={image} alt={title} className="h-[420px] object-contain" />
      </div>

      <div className="order-1 px-10 space-y-8 text-white lg:order-2">
        <h2 className="max-w-sm text-4xl font-bold leading-relaxed">{title}</h2>

        <Button
          variant="outline"
          className="text-white border-white hover:bg-white hover:text-slate-700"
        >
          {button}
        </Button>
      </div>
    </div>
  );
}

export default HeroSlide;
