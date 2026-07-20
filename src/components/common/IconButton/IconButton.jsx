function IconButton({ children, className = '', ...props }) {
  return (
    <button
      className={`flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 transition hover:bg-slate-100 ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

export default IconButton;
