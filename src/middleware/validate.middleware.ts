import { error } from '../utils/response';
/**
 * Generic validation middleware factory
 * @param {object} schema - Zod schema to validate against
 * @param {string} type - Type of data to validate ('body', 'query', 'params')
 */
const validate = (schema, type = 'body') => {
    return (req, res, next) => {
        try {
            const dataToValidate = req[type];
            if (!dataToValidate) {
                return error(res, `No ${type} data provided`, 400);
            }
            const result = schema.safeParse(dataToValidate);
            if (!result.success) {
                const errors = result.error.errors.map((err) => ({
                    field: err.path.join('.'),
                    message: err.message,
                }));
                return error(res, 'Validation failed', 400, errors);
            }
            req[type] = result.data;
            next();
        }
        catch (err) {
            return error(res, 'Validation error', 400);
        }
    };
};
export { validate };
