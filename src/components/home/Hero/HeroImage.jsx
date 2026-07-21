function HeroImage({ image, title }) {
  return (
    <div className="flex justify-center">
      <img src={image} alt={title} className="object-contain max-h-150" />
    </div>
  );
}

export default HeroImage;
