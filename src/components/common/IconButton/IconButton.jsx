function IconButton({ children, className = '', ...props }) {
  return (
    <button
      className={`
        flex
        h-10
        w-10
        items-center
        justify-center
        rounded-full
        transition
        hover:bg-gray-100
        ${className}
      `}
      {...props}
    >
      {children}
    </button>
  );
}

export default IconButton;
