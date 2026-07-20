const variants = {
  primary: 'bg-slate-700 text-white hover:bg-slate-800',

  secondary: 'bg-white border border-slate-700 text-slate-700 hover:bg-slate-700 hover:text-white',

  outline: 'border border-gray-300 hover:border-slate-700 hover:text-slate-700',

  danger: 'bg-red-500 text-white hover:bg-red-600',
};

function Button({ children, variant = 'primary', className = '', ...props }) {
  return (
    <button
      className={`rounded-full px-6 py-3 transition duration-300 ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

export default Button;
