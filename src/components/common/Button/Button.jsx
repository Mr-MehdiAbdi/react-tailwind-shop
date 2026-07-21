const variants = {
  primary: 'bg-slate-700 text-white hover:bg-slate-800',

  outline: 'border border-slate-400 bg-white hover:bg-slate-700 hover:text-white',

  ghost: 'hover:bg-gray-100',

  danger: 'bg-red-500 text-white hover:bg-red-600',
};

const sizes = {
  sm: 'px-4 py-2 text-sm',

  md: 'px-6 py-3',

  lg: 'px-8 py-4',
};

function Button({ children, variant = 'primary', size = 'md', className = '', ...props }) {
  return (
    <button
      className={`
        inline-flex
        items-center
        justify-center
        whitespace-nowrap
        rounded-full
        transition-all
        duration-300
        ${variants[variant]}
        ${sizes[size]}
        ${className}
      `}
      {...props}
    >
      {children}
    </button>
  );
}

export default Button;
