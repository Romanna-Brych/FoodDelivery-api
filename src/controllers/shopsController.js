import Shop from '../models/shop.js';

export const getShopsController = async (req, res) => {
  const { minRating, maxRating } = req.query;

  const filter = {};

  if (minRating || maxRating) {
    filter.rating = {};

    if (minRating) {
      filter.rating.$gte = Number(minRating);
    }

    if (maxRating) {
      filter.rating.$lte = Number(maxRating);
    }
  }

  const shops = await Shop.find(filter);

  res.status(200).json({
    status: 200,
    message: 'Successfully found shops!',
    data: shops,
  });
};
