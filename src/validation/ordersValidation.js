import { Joi, Segments } from 'celebrate';
import { isValidObjectId } from 'mongoose';

const objectIdValidator = (value, helpers) => {
  return !isValidObjectId(value) ? helpers.message('Id is not valid') : value;
};

export const createOrderSchema = {
  [Segments.BODY]: Joi.object({
    name: Joi.string().trim().min(2).max(100).required(),
    email: Joi.string().trim().email().required(),
    phone: Joi.string().trim().min(3).max(30).required(),
    address: Joi.string().trim().min(3).max(200).required(),
    items: Joi.array()
      .items(
        Joi.object({
          productId: Joi.string().required().custom(objectIdValidator),
          quantity: Joi.number().integer().min(1).required(),
        }),
      )
      .min(1)
      .required(),
  }),
};
