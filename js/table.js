document.querySelectorAll("[data-table-widget]").forEach((widget) => {
  const searchInput = widget.querySelector("[data-table-search]");
  const tbody = widget.querySelector("tbody");
  const emptyRow = widget.querySelector("[data-table-empty]");
  const rows = [...tbody.querySelectorAll("tr[data-row]")];
  let sortCol = null;
  let sortAsc = true;

  function filterRows() {
    const query = searchInput ? searchInput.value.trim().toLowerCase() : "";
    let visibleCount = 0;

    rows.forEach((row) => {
      const matches = row.textContent.toLowerCase().includes(query);
      row.hidden = !matches;
      if (matches) visibleCount += 1;
    });

    if (emptyRow) emptyRow.hidden = visibleCount > 0;
  }

  if (searchInput) {
    searchInput.addEventListener("input", filterRows);
  }

  widget.addEventListener("click", (event) => {
    const sortBtn = event.target.closest("[data-sort-col]");
    if (!sortBtn) return;

    const colIndex = Number(sortBtn.getAttribute("data-sort-col"));
    sortAsc = sortCol === colIndex ? !sortAsc : true;
    sortCol = colIndex;

    rows.sort((a, b) => {
      const aText = a.children[colIndex].textContent.trim().toLowerCase();
      const bText = b.children[colIndex].textContent.trim().toLowerCase();
      return sortAsc ? aText.localeCompare(bText) : bText.localeCompare(aText);
    });

    rows.forEach((row) => tbody.appendChild(row));
    if (emptyRow) tbody.appendChild(emptyRow);
  });
});