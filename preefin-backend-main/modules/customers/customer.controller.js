// const Customer = require("./customer.model.js");

// exports.getAllCustomers = async (req, res) => {
//   try {
//     const data = await Customer.find().sort({ createdAt: -1 });
//     res.status(200).json({ success: true, data });
//   } catch (err) {
//     res.status(500).json({ success: false, message: err.message });
//   }
// };

// exports.getCustomerById = async (req, res) => {
//   try {
//     const data = await Customer.findById(req.params.id);
//     if (!data) return res.status(404).json({ success: false, message: "Customer not found" });
//     res.status(200).json({ success: true, data });
//   } catch (err) {
//     res.status(500).json({ success: false, message: err.message });
//   }
// };

// exports.createCustomer = async (req, res) => {
//   try {
//     const data = await Customer.create(req.body);
//     res.status(201).json({ success: true, data });
//   } catch (err) {
//     res.status(400).json({ success: false, message: err.message });
//   }
// };

// exports.updateCustomer = async (req, res) => {
//   try {
//     const data = await Customer.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
//     if (!data) return res.status(404).json({ success: false, message: "Customer not found" });
//     res.status(200).json({ success: true, data });
//   } catch (err) {
//     res.status(400).json({ success: false, message: err.message });
//   }
// };

// exports.deleteCustomer = async (req, res) => {
//   try {
//     const data = await Customer.findByIdAndDelete(req.params.id);
//     if (!data) return res.status(404).json({ success: false, message: "Customer not found" });
//     res.status(200).json({ success: true, message: "Customer deleted" });
//   } catch (err) {
//     res.status(500).json({ success: false, message: err.message });
//   }
// };

// const Customer = require("./customer.model");

// ── GET ALL — now supports search + pagination ─────────────────────────────
// Examples:
//   GET /api/customers                              → all customers, page 1
//   GET /api/customers?page=2&limit=5                → page 2, 5 per page
//   GET /api/customers?search=Hassan                 → search by name/phone/company
//   GET /api/customers?status=Active                 → filter by status
//   GET /api/customers?search=Bright&page=1&limit=10 → combined
// exports.getAllCustomers = async (req, res) => {
//   try {
//     const page  = parseInt(req.query.page)  || 1;
//     const limit = parseInt(req.query.limit) || 10;
//     const skip  = (page - 1) * limit;

//     // Build filter object
//     const filter = {};

//     if (req.query.status) {
//       filter.status = req.query.status;
//     }

//     if (req.query.search) {
//       const searchRegex = new RegExp(req.query.search, "i"); // case-insensitive
//       filter.$or = [
//         { customerName: searchRegex },
//         { phoneNo:      searchRegex },
//         { companyName:  searchRegex },
//       ];
//     }

//     const totalRecords = await Customer.countDocuments(filter);
//     const totalPages    = Math.ceil(totalRecords / limit);

//     const data = await Customer.find(filter)
//       .sort({ createdAt: -1 })
//       .skip(skip)
//       .limit(limit);

//     res.status(200).json({
//       success: true,
//       data,
//       pagination: {
//         currentPage: page,
//         totalPages,
//         totalRecords,
//         limit,
//         hasNextPage: page < totalPages,
//         hasPrevPage: page > 1,
//       },
//     });
//   } catch (err) {
//     res.status(500).json({ success: false, message: err.message });
//   }
// };

// exports.getCustomerById = async (req, res) => {
//   try {
//     const data = await Customer.findById(req.params.id);
//     if (!data) return res.status(404).json({ success: false, message: "Customer not found" });
//     res.status(200).json({ success: true, data });
//   } catch (err) {
//     res.status(500).json({ success: false, message: err.message });
//   }
// };

// exports.createCustomer = async (req, res) => {
//   try {
//     const data = await Customer.create(req.body);
//     res.status(201).json({ success: true, data });
//   } catch (err) {
//     res.status(400).json({ success: false, message: err.message });
//   }
// };

// exports.updateCustomer = async (req, res) => {
//   try {
//     const data = await Customer.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
//     if (!data) return res.status(404).json({ success: false, message: "Customer not found" });
//     res.status(200).json({ success: true, data });
//   } catch (err) {
//     res.status(400).json({ success: false, message: err.message });
//   }
// };

// exports.deleteCustomer = async (req, res) => {
//   try {
//     const data = await Customer.findByIdAndDelete(req.params.id);
//     if (!data) return res.status(404).json({ success: false, message: "Customer not found" });
//     res.status(200).json({ success: true, message: "Customer deleted" });
//   } catch (err) {
//     res.status(500).json({ success: false, message: err.message });
//   }
// };


const Customer = require("./customer.model");
const { paginate, buildSearchFilter } = require("../../utils/paginate");

exports.getAllCustomers = async (req, res) => {
  try {
    const filter = { ...buildSearchFilter(req.query.search, ["customerName", "phoneNo", "companyName"]) };
    if (req.query.status) filter.status = req.query.status;

    const result = await paginate(Customer, filter, req.query);
    res.status(200).json({ success: true, ...result });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getCustomerById = async (req, res) => {
  try {
    const data = await Customer.findById(req.params.id);
    if (!data) return res.status(404).json({ success: false, message: "Customer not found" });
    res.status(200).json({ success: true, data });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.createCustomer = async (req, res) => {
  try {
    const data = await Customer.create(req.body);
    res.status(201).json({ success: true, data });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

exports.updateCustomer = async (req, res) => {
  try {
    const data = await Customer.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!data) return res.status(404).json({ success: false, message: "Customer not found" });
    res.status(200).json({ success: true, data });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

exports.deleteCustomer = async (req, res) => {
  try {
    const data = await Customer.findByIdAndDelete(req.params.id);
    if (!data) return res.status(404).json({ success: false, message: "Customer not found" });
    res.status(200).json({ success: true, message: "Customer deleted" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};