/**
 * Build pagination parameters
 * @param {object} query - Express query object
 * @returns {object} Pagination params
 */
const buildPagination = (query) => {
    const page = Math.max(1, parseInt(query.page) || 1);
    const limit = Math.min(100, Math.max(1, parseInt(query.limit) || 10));
    const skip = (page - 1) * limit;
    return { page, limit, skip };
};

/**
 * Pagination middleware: parses page/limit and stores result on req.pagination.
 */
const getPagination = (req, _res, next) => {
    req.pagination = buildPagination(req.query || {});
    next();
};
/**
 * Build Prisma where clause for filtering
 * @param {object} query - Express query object
 * @param {object} allowedFilters - Map of query param to Prisma field
 * @returns {object} Prisma where clause
 */
const buildWhereClause = (query, allowedFilters = {}) => {
    const where = {};
    for (const [param, field] of Object.entries(allowedFilters)) {
        if (query[param] !== undefined && query[param] !== '') {
            if (param.includes('Min') || param.includes('Max')) {
                const baseField = param.replace(/Min|Max/, '');
                const operator = param.includes('Min') ? 'gte' : 'lte';
                if (!where[field]) {
                    where[field] = {};
                }
                where[field][operator] = parseFloat(query[param]);
            }
            else if (query[param] === 'true' || query[param] === 'false') {
                where[field] = query[param] === 'true';
            }
            else {
                where[field] = query[param];
            }
        }
    }
    return where;
};
/**
 * Build Prisma where clause for search
 * @param {string} searchTerm - Search term
 * @param {string[]} fields - Fields to search in
 * @returns {object} Prisma where clause with OR conditions
 */
const buildSearchClause = (searchTerm, fields = []) => {
    if (!searchTerm || fields.length === 0) {
        return {};
    }
    const searchConditions = fields.map((field) => ({
        [field]: { contains: searchTerm, mode: 'insensitive' },
    }));
    return { OR: searchConditions };
};
/**
 * Build Prisma orderBy clause
 * @param {object} query - Express query object
 * @param {string} defaultField - Default field to sort by
 * @returns {object} Prisma orderBy clause
 */
const buildOrderBy = (query, defaultField = 'createdAt') => {
    const sortBy = query.sortBy || defaultField;
    const order = query.order === 'asc' ? 'asc' : 'desc';
    return { [sortBy]: order };
};
/**
 * Build paginated response metadata
 * @param {number} total - Total number of items
 * @param {number} page - Current page number
 * @param {number} limit - Items per page
 * @returns {object} Pagination metadata
 */
const getPaginationMeta = (total, page, limit) => {
    const totalPages = Math.ceil(total / limit);
    return {
        total,
        page,
        limit,
        totalPages,
        hasNextPage: page < totalPages,
        hasPrevPage: page > 1,
    };
};
export {
    buildPagination,
    getPagination,
    buildWhereClause,
    buildSearchClause,
    buildOrderBy,
    getPaginationMeta,
};
