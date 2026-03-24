import { Joi, Segments } from 'celebrate';

export const getShopsSchema = {
  [Segments.QUERY]: Joi.object({
    minRating: Joi.number().min(1).max(5),
    maxRating: Joi.number().min(1).max(5),
  }),
};
