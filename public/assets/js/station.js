document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("[data-form='station-form']").forEach((form) => {
    const combobox = form.querySelector("[data-combobox]");
    if (!combobox) return;

    const input = combobox.querySelector("[data-combobox-input]");
    const content = combobox.querySelector("[data-combobox-content]");
    const results = combobox.querySelector("[data-combobox-results]");
    const addressInput = form.querySelector("#address");
    const postalCodeInput = form.querySelector("#postal-code");
    const cityInput = form.querySelector("#city");

    let debounceTimeout;
    let abortController = null;

    const debounce =
      (fn, delay) =>
      (...args) => {
        clearTimeout(debounceTimeout);
        debounceTimeout = setTimeout(() => fn(...args), delay);
      };

    async function fetchSuggestions(query) {
      if (!query || query.length < 3) {
        results.innerHTML = "";
        content.style.display = "none";
        return;
      }

      if (abortController) {
        abortController.abort();
      }

      abortController = new AbortController();

      try {
        const res = await fetch(
          `/api/addresses/autocomplete?q=${encodeURIComponent(query)}`,
          { signal: abortController.signal }
        );

        if (!res.ok) return;

        const data = await res.json();

        results.innerHTML = "";

        data.forEach((item) => {
          const div = document.createElement("div");
          div.className = "combobox__item";
          div.dataset.value = item.label;
          div.dataset.text = item.label;
          div.dataset.address = `${item.street} ${item.houseNumber}`;
          div.dataset.postal = item.postalCode ?? "";
          div.dataset.city = item.city ?? "";
          div.textContent = item.label;
          results.appendChild(div);
        });

        content.style.display = data.length ? "block" : "none";
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error("Autocomplete error:", error);
        }
      }
    }

    input.addEventListener(
      "input",
      debounce((e) => {
        fetchSuggestions(e.target.value);
      }, 250)
    );

    results.addEventListener("click", (e) => {
      const item = e.target.closest(".combobox__item");
      if (!item) return;

      input.value = item.dataset.value;
      addressInput.value = item.dataset.address;
      postalCodeInput.value = item.dataset.postal;
      cityInput.value = item.dataset.city;
      results.innerHTML = "";

      content.style.display = "none";
    });

    if (input.value && postalCodeInput.value && cityInput.value) {
      console.log(
        "Form pre-filled:",
        input.value,
        postalCodeInput.value,
        cityInput.value
      );
    }
  });
});
