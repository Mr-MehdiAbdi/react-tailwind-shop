import { FiSearch } from 'react-icons/fi';

function SearchBox({ className = '', inputClassName = '' }) {
  return (
    <div className={`flex items-center rounded-md border border-gray-200 bg-white ${className}`}>
      <input
        type="text"
        placeholder="جستجو..."
        className={`px-3 py-2 text-sm outline-none lg:w-56 ${inputClassName}`}
      />

      <button type="button" className="px-3 text-slate-600 hover:text-slate-900">
        <FiSearch size={18} />
      </button>
    </div>
  );
}

export default SearchBox;
