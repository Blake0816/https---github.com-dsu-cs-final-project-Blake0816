fetch("/api/quote-count")
  .then(res => res.json())
  .then(data => {
    document.getElementById("quoteCount").textContent =
      `${data.count} quotes submitted`;
  })
  .catch(() => {
    document.getElementById("quoteCount").textContent =
      "Unable to load data";
  });