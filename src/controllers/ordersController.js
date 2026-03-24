import Product from '../models/Product.js';
import Order from '../models/Order.js';
import createHttpError from 'http-errors';

export const createOrderController = async (req, res) => {
  const { name, email, phone, address, items } = req.body;

  const productIds = items.map((item) => item.productId);

  const products = await Product.find({
    _id: { $in: productIds },
  });

  const orderItems = items.map((item) => {
    const product = products.find((p) => String(p._id) === item.productId);

    if (!product) {
      throw createHttpError(404, 'Product not found');
    }

    return {
      productId: product._id,
      name: product.name,
      price: product.price,
      quantity: item.quantity,
    };
  });

  const totalPrice = orderItems.reduce((sum, item) => {
    return sum + item.price * item.quantity;
  }, 0);

  const order = await Order.create({
    name,
    email,
    phone,
    address,
    items: orderItems,
    totalPrice,
  });

  res.status(201).json({
    status: 201,
    message: 'Order successfully created!',
    data: order,
  });
};
