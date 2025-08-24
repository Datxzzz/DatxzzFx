document.getElementById("downloadForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const url = document.getElementById("urlInput").value;
  const resultBox = document.getElementById("result");
  resultBox.textContent = "Loading...";

  try {
    const res = await fetch(`/api/all-one-downloader?url=${encodeURIComponent(url)}`);
    const data = await res.json();
    resultBox.textContent = JSON.stringify(data, null, 2);
  } catch (err) {
    resultBox.textContent = "Error: " + err.message;
  }
});