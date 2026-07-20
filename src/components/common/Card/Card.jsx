function Card({ children, className = '' }) {
  return (
    <div className={`rounded-2xl bg-white shadow-sm transition hover:shadow-lg ${className}`}>
      {children}
    </div>
  );
}

export default Card;
