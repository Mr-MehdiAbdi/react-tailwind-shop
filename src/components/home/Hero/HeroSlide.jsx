import Button from '../../common/Button';

function HeroSlide({ title, image, button }) {
  return (
    <div className="grid min-h-96 items-center bg-[#4b5b71] lg:grid-cols-2">
      <div className="flex justify-center order-2 lg:order-1">
        <img src={image} alt={title} className="h-96 object-contain" />
      </div>

      <div className="order-1 px-8 space-y-8 text-white lg:order-2 lg:px-12">
        <h2 className="max-w-sm text-3xl font-extrabold leading-relaxed lg:text-[40px]">{title}</h2>

        <Button variant="ghost" className="border border-white/90 text-white hover:bg-white/15">
          {button}
        </Button>
      </div>
    </div>
  );
}

export default HeroSlide;
