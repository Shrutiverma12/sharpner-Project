export const getCartForUser = (req, res) => {
  const userId = req.params.userId;

  res.send(`Fetching cart for user with ID: ${userId}`);
};

export const addProductToCart = (req, res) => {
  const userId = req.params.userId;

  res.send(`Adding product to cart for user with ID: ${userId}`);
};
