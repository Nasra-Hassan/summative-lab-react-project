import SearchBar from "./SearchBar";

function Sidebar({ searchTerm, setSearchTerm }) {
  return (
    <aside className="sidebar">
      <SearchBar
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
      />

      <ul>
        <li>Location 1</li>
        <li>Location 2</li>
        <li>Location 3</li>
        <li>Location 4</li>
      </ul>
    </aside>
  );
}

export default Sidebar;