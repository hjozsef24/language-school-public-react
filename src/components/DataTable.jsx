import { useState, useMemo, useEffect } from "react";

export default function DataTable({
  data,
  pagination = false,
  itemsPerPage = 10,
  wrapperRef,
}) {
  const { header, body, title } = data;
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = useMemo(
    () => Math.ceil(body.length / itemsPerPage),
    [body.length, itemsPerPage]
  );

  useEffect(() => {
    if (pagination && currentPage > totalPages) {
      setCurrentPage(totalPages || 1);
    }
  }, [pagination, totalPages, currentPage]);

  const paginatedData = useMemo(() => {
    if (!pagination) return body;

    const startIndex = (currentPage - 1) * itemsPerPage;
    return body.slice(startIndex, startIndex + itemsPerPage);
  }, [body, currentPage, itemsPerPage, pagination]);

  const handlePageChange = (newPage) => {
    setCurrentPage(newPage);

    setTimeout(() => {
      if (wrapperRef?.current) {
        const offset = window.innerWidth > 1199 ? 120 : 100;
        const elementTop =
          wrapperRef.current.getBoundingClientRect().top + window.pageYOffset;
        const scrollTo = elementTop - offset;

        window.scrollTo({
          top: scrollTo,
          behavior: "smooth",
        });
      }
    }, 100);
  };

  return (
    <>
      {title && <h5 className="mb-3">{title}</h5>}

      <div className="table-responsive">
        <table>
          <thead>
            <tr>
              {header.map((value, key) => (
                <th key={key} scope="col">
                  {value}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {paginatedData.map((row, rowIndex) => (
              <tr key={rowIndex}>
                {Object.entries(row).map(([key, value]) => (
                  <td key={key} className="align-middle">
                    {value}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {pagination && totalPages > 1 && (
        <div className="pagination__wrapper">
          <button
            className="btn btn--secondary"
            disabled={currentPage === 1}
            onClick={() => handlePageChange(currentPage - 1)}
          >
            Előző
          </button>
          <div className="pagination__text">
            <p>
              {currentPage} / {totalPages}
            </p>
          </div>
          <button
            className="btn btn--secondary"
            disabled={currentPage === totalPages}
            onClick={() => handlePageChange(currentPage + 1)}
          >
            Következő
          </button>
        </div>
      )}
    </>
  );
}
