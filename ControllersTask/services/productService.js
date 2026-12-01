import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const getAllProductsService = () => {
  const file = path.join(__dirname, '..', 'view', 'product.html');
  return file;
};

// Get product by ID
export const getProductByIdService = (id) => {
  return `Fetching product with ID: ${id}`;
};

// Add a new product
export const addProductService = (productData) => {
  return 'Adding a new product';
};
