const { autocompleteAddresses } = require("../services/addressService");

exports.autocomplete = async (req, res) => {
  const query = req.query.q;
  if (!query) return res.json([]);

  try {
    const results = await autocompleteAddresses(query);
    const formatted = results.map((item) => ({
      label: item.label,
      street: item.street,
      houseNumber: item.houseNumber,
      postalCode: item.postalCode,
      city: item.city,
    }));

    res.json(formatted);
  } catch (error) {
    console.error(error.message);
  }
};
