import { FiSearch } from 'react-icons/fi';

function SearchBox() {
  return (
    <div className="items-center hidden bg-white border border-gray-200 rounded-md lg:flex">
      <input type="text" placeholder="جستجو..." className="w-56 px-3 py-2 text-sm outline-none" />

      <button className="px-3">
        <FiSearch size={18} />
      </button>
    </div>
  );
}

export default SearchBox;
