// utils/paginate.js
// Reusable pagination + search helper.
//
// Usage in any controller:
//   const { paginate } = require("../../utils/paginate");
//   const result = await paginate(Model, filter, req.query);
//   res.status(200).json({ success: true, ...result });

exports.paginate = async (Model, filter, query, sortField = "createdAt") => {
  const page  = parseInt(query.page)  || 1;
  const limit = parseInt(query.limit) || 10;
  const skip  = (page - 1) * limit;

  const totalRecords = await Model.countDocuments(filter);
  const totalPages    = Math.ceil(totalRecords / limit) || 1;

  const data = await Model.find(filter)
    .sort({ [sortField]: -1 })
    .skip(skip)
    .limit(limit);

  return {
    data,
    pagination: {
      currentPage: page,
      totalPages,
      totalRecords,
      limit,
      hasNextPage: page < totalPages,
      hasPrevPage: page > 1,
    },
  };
};

// Builds a case-insensitive $or search filter across given fields.
// Usage: buildSearchFilter(req.query.search, ["customerName", "phoneNo"])
exports.buildSearchFilter = (searchTerm, fields) => {
  if (!searchTerm || !fields || fields.length === 0) return {};
  const regex = new RegExp(searchTerm, "i");
  return { $or: fields.map((f) => ({ [f]: regex })) };
};