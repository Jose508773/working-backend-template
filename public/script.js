const button = document.getElementById("call-api");
const result = document.getElementById("result");

button.addEventListener("click", async () => {
  result.textContent = "Loading…";

  try {
    const response = await fetch("/api/hello");

    if (!response.ok) {
      throw new Error(`Request failed (${response.status})`);
    }

    const data = await response.json();
    result.textContent = data.message;
  } catch (error) {
    result.textContent =
      error instanceof Error ? error.message : "Something went wrong.";
  }
});
