import { FiSearch } from 'react-icons/fi';

function SearchBox({ className = '', inputClassName = '' }) {
  return (
    <div className={`flex items-center rounded-lg bg-slate-100 ${className}`}>
      <input
        type="text"
        placeholder="جستجو..."
        className={`w-full bg-transparent px-4 py-2.5 text-sm text-slate-700 outline-none placeholder:text-slate-500 ${inputClassName}`}
        dir="rtl"
      />

      <button type="button" className="px-4 text-slate-600 hover:text-slate-900">
        <FiSearch size={18} />
      </button>
    </div>
  );
}

export default SearchBox;
