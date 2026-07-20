function SectionTitle({ title, subtitle }) {
  return (
    <div className="mb-10 text-center">
      {subtitle && <p className="mb-2 text-sm text-slate-500">{subtitle}</p>}

      <h2 className="text-3xl font-bold">{title}</h2>
    </div>
  );
}

export default SectionTitle;
