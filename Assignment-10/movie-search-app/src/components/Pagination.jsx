function Pagination({ page, setPage, totalResults }) {
  const totalPages = Math.ceil(totalResults / 10);

  return (
    <div className="pagination">
      <button
        disabled={page === 1}
        onClick={() => setPage((previous) => previous - 1)}
      >
        ← Previous
      </button>

      <span>
        Page {page} of {totalPages}
      </span>

      <button
        disabled={page >= totalPages}
        onClick={() => setPage((previous) => previous + 1)}
      >
        Next →
      </button>
    </div>
  );
}

export default Pagination;