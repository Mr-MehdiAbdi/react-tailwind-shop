import Button from '../../common/Button/Button';

function HeroContent({ subtitle, title, description, button }) {
  return (
    <div className="space-y-6">
      <span className="text-sm tracking-[4px] text-slate-500 uppercase">{subtitle}</span>

      <h1 className="text-5xl font-bold leading-tight">{title}</h1>

      <p className="max-w-xl leading-8 text-gray-600">{description}</p>

      <Button>{button}</Button>
    </div>
  );
}

export default HeroContent;
