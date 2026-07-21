import { FiSearch } from 'react-icons/fi';

function SearchBox() {
  return (
    <div className="items-center hidden overflow-hidden border border-gray-300 rounded-full md:flex">
      <input type="text" placeholder="جستجوی محصول..." className="w-64 px-4 py-2 outline-none" />

      <button className="px-4">
        <FiSearch size={18} />
      </button>
    </div>
  );
}

export default SearchBox;
