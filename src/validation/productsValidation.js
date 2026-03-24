import { Joi, Segments } from 'celebrate';
import { isValidObjectId } from 'mongoose';

const objectIdValidator = (value, helpers) => {
  return !isValidObjectId(value) ? helpers.message('Id is not valid') : value;
};

export const getProductsSchema = {
  [Segments.QUERY]: Joi.object({
    shopId: Joi.string().custom(objectIdValidator),
    category: Joi.alternatives().try(
      Joi.string().trim().min(2).max(50),
      Joi.array().items(Joi.string().trim().min(2).max(50)).min(1),
    ),
    sortBy: Joi.string().valid('price', 'name'),
    order: Joi.string().valid('asc', 'desc').default('asc'),
  }),
};
