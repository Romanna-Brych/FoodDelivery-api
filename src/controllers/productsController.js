import Product from '../models/product.js';

export const getProductsController = async (req, res) => {
  const { shopId, category, sortBy, order } = req.query;

  const filter = {};
  const sort = {};

  if (shopId) {
    filter.shopId = shopId;
  }

  if (category) {
    filter.category = Array.isArray(category) ? { $in: category } : category;
  }

  if (sortBy) {
    sort[sortBy] = order === 'desc' ? -1 : 1;
  }

  const products = await Product.find(filter).sort(sort);

  res.status(200).json({
    status: 200,
    message: 'Successfully found products!',
    data: products,
  });
};
