export default function Pagination({ total, itemsPerPage, currentPage, onPageChange }) {
  const pages = Math.ceil(total / itemsPerPage);

  return (
    <div className="pagination">
      {[...Array(pages)].map((_, i) => (
        <button
          key={i}
          className={currentPage === i + 1 ? "active" : ""}
          onClick={() => onPageChange(i + 1)}
        >
          {i + 1}
        </button>
      ))}
    </div>
  );
}
