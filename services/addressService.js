const BASE_URL = "https://api.dataforsyningen.dk";

async function autocompleteAddresses(query, limit = 5, minLength = 3) {
  if (!query || query.length < minLength) {
    return [];
  }

  const url =
    `${BASE_URL}/adresser/autocomplete` +
    `?q=${encodeURIComponent(query)}` +
    `&per_side=${limit}`;

  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`Error status: ${response.status}`);
    }

    const data = await response.json();

    return data.map((item) => ({
      id: item.id,
      label: item.tekst,
      street: item.adresse?.vejnavn ?? null,
      houseNumber: item.adresse?.husnr ?? null,
      postalCode: item.adresse?.postnr ?? null,
      city: item.adresse?.postnrnavn ?? null,
    }));
  } catch (error) {
    console.error(error.message);
    return [];
  }
}

module.exports = { autocompleteAddresses };
