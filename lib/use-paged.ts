import * as React from "react";

export function usePaged<T>(items: T[], perPage = 10) {
  const [page, setPage] = React.useState(1);
  const pages = Math.max(1, Math.ceil(items.length / perPage));
  React.useEffect(() => {
    if (page > pages) setPage(1);
  }, [pages, page]);
  const slice = items.slice((page - 1) * perPage, page * perPage);
  return { page, setPage, pages, slice, total: items.length, perPage };
}
