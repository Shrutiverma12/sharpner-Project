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
  const result = addProductService();
  res.send(result);
};

export const getProductById = (req, res) => {
  const id = req.params.id;
  const result = getProductByIdService(id);
  res.send(result);
};
