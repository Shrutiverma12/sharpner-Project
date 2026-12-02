import {
  getAllProductsService,
  getProductByIdService,
  addProductService,
} from '../services/productService.js';

export const getAllProducts = (req, res) => {
  const result = getAllProductsService();
  res.sendFile(result);
};

export const addProduct = (req, res) => {
  const data = req.body;
  const result = addProductService(data);
  res.json({ value: data.productName });
};

export const getProductById = (req, res) => {
  const id = req.params.id;
  const result = getProductByIdService(id);
  res.send(result);
};
