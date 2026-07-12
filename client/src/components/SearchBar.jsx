import { FaSearch } from "react-icons/fa";

function SearchBar({ search, setSearch }) {
  return (
    <div
      style={{
        position: "relative",
        margin: "25px 0",
      }}
    >
      <FaSearch
        style={{
          position: "absolute",
          left: "18px",
          top: "50%",
          transform: "translateY(-50%)",
          color: "#64748b",
          fontSize: "18px",
        }}
      />

      <input
        type="text"
        placeholder="Search transactions..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          width: "100%",
          padding: "15px 20px 15px 50px",
          borderRadius: "12px",
          border: "1px solid #d1d5db",
          outline: "none",
          fontSize: "16px",
          background: "#fff",
          boxShadow: "0 5px 15px rgba(0,0,0,.05)",
          boxSizing: "border-box",
        }}
      />
    </div>
  );
}

export default SearchBar;