function Badge({ children }) {
  return (
    <span className="px-3 py-1 text-xs font-medium text-white bg-green-600 rounded-full">
      {children}
    </span>
  );
}

export default Badge;
