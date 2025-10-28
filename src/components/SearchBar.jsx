function SearchBar({ searchTerm, setSearchTerm, onSearch }) {
  return (
    <div className="my-4 flex justify-center">
      <input
        type="text"
        placeholder="Search for movies..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="p-2 border rounded-md w-64"
      />
      <button
        onClick={onSearch}
        className="ml-2 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-md transition duration-300"
      >
        Search
      </button>
    </div>
  );
}

export default SearchBar;
