// const jwt    = require("jsonwebtoken");
// const bcrypt = require("bcryptjs");
// const User   = require("./user.model");

// // Generate Token
// const generateToken = (user) => {
//   return jwt.sign(
//     {
//       userId:     user._id,
//       role:       user.role,
//       businessId: user.businessId,
//     },
//     process.env.JWT_SECRET || "preefin_secret_key",
//     { expiresIn: "7d" }
//   );
// };

// // REGISTER
// exports.register = async (req, res) => {
//   try {
//     const { name, email, password, role, businessId } = req.body;

//     if (!name || !email || !password) {
//       return res.status(400).json({ success: false, message: "Name, email and password are required" });
//     }

//     const existingUser = await User.findOne({ email });
//     if (existingUser) {
//       return res.status(400).json({ success: false, message: "Email already registered" });
//     }

//     const hashedPassword = await bcrypt.hash(password, 10);

//     const user = await User.create({
//       name,
//       email,
//       password:   hashedPassword,
//       role:       role || "Staff",
//       businessId: businessId || null,
//     });

//     const token = generateToken(user);

//     res.status(201).json({
//       success: true,
//       message: "User registered successfully",
//       token,
//       user: {
//         id:    user._id,
//         name:  user.name,
//         email: user.email,
//         role:  user.role,
//       },
//     });
//   } catch (err) {
//     res.status(500).json({ success: false, message: err.message });
//   }
// };

// // LOGIN
// exports.login = async (req, res) => {
//   try {
//     const { email, password } = req.body;

//     if (!email || !password) {
//       return res.status(400).json({ success: false, message: "Email and password are required" });
//     }

//     const user = await User.findOne({ email });
//     if (!user) {
//       return res.status(401).json({ success: false, message: "Invalid email or password" });
//     }

//     if (user.status === "Inactive") {
//       return res.status(403).json({ success: false, message: "Account inactive. Contact admin." });
//     }

//     const isMatch = await bcrypt.compare(password, user.password);
//     if (!isMatch) {
//       return res.status(401).json({ success: false, message: "Invalid email or password" });
//     }

//     user.lastLogin = new Date();
//     await user.save();

//     const token = generateToken(user);

//     res.status(200).json({
//       success: true,
//       message: "Login successful",
//       token,
//       user: {
//         id:         user._id,
//         name:       user.name,
//         email:      user.email,
//         role:       user.role,
//         businessId: user.businessId,
//       },
//     });
//   } catch (err) {
//     res.status(500).json({ success: false, message: err.message });
//   }
// };

// // GET ME
// exports.getMe = async (req, res) => {
//   try {
//     const user = await User.findById(req.user.userId).select("-password");
//     if (!user) return res.status(404).json({ success: false, message: "User not found" });
//     res.status(200).json({ success: true, data: user });
//   } catch (err) {
//     res.status(500).json({ success: false, message: err.message });
//   }
// };

// // CHANGE PASSWORD
// exports.changePassword = async (req, res) => {
//   try {
//     const { oldPassword, newPassword } = req.body;

//     const user = await User.findById(req.user.userId);
//     if (!user) return res.status(404).json({ success: false, message: "User not found" });

//     const isMatch = await bcrypt.compare(oldPassword, user.password);
//     if (!isMatch) return res.status(400).json({ success: false, message: "Old password is incorrect" });

//     user.password = await bcrypt.hash(newPassword, 10);
//     await user.save();

//     res.status(200).json({ success: true, message: "Password changed successfully" });
//   } catch (err) {
//     res.status(500).json({ success: false, message: err.message });
//   }
// };


const jwt    = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const User   = require("./user.model");
const { logAudit } = require("../../middleware/audit.middleware");

const generateToken = (user) => {
  return jwt.sign(
    { userId: user._id, role: user.role, businessId: user.businessId },
    process.env.JWT_SECRET || "preefin_secret_key",
    { expiresIn: "7d" }
  );
};

exports.register = async (req, res) => {
  try {
    const { name, email, password, role, businessId } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ success: false, message: "Name, email and password are required" });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ success: false, message: "Email already registered" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({
      name, email, password: hashedPassword,
      role: role || "Staff", businessId: businessId || null,
    });

    const token = generateToken(user);

    res.status(201).json({
      success: true,
      message: "User registered successfully",
      token,
      user: { id: user._id, name: user.name, email: user.email, role: user.role },
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ success: false, message: "Email and password are required" });
    }

    const user = await User.findOne({ email });
    if (!user) {
      // Log failed login attempt — no userId since we don't know who tried
      await logAudit(
        { ip: req.ip, user: null },
        "LOGIN_FAILED",
        "Auth",
        null,
        null,
        { email, reason: "User not found" }
      );
      return res.status(401).json({ success: false, message: "Invalid email or password" });
    }

    if (user.status === "Inactive") {
      return res.status(403).json({ success: false, message: "Account inactive. Contact admin." });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      await logAudit(
        { ip: req.ip, user: { userId: user._id, email: user.email } },
        "LOGIN_FAILED",
        "Auth",
        user._id,
        null,
        { email, reason: "Wrong password" }
      );
      return res.status(401).json({ success: false, message: "Invalid email or password" });
    }

    user.lastLogin = new Date();
    await user.save();

    const token = generateToken(user);

    // Log successful login
    await logAudit(
      { ip: req.ip, user: { userId: user._id, email: user.email, role: user.role } },
      "LOGIN",
      "Auth",
      user._id,
      null,
      { email: user.email, loginTime: user.lastLogin }
    );

    res.status(200).json({
      success: true,
      message: "Login successful",
      token,
      user: { id: user._id, name: user.name, email: user.email, role: user.role, businessId: user.businessId },
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user.userId).select("-password");
    if (!user) return res.status(404).json({ success: false, message: "User not found" });
    res.status(200).json({ success: true, data: user });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.changePassword = async (req, res) => {
  try {
    const { oldPassword, newPassword } = req.body;
    const user = await User.findById(req.user.userId);
    if (!user) return res.status(404).json({ success: false, message: "User not found" });

    const isMatch = await bcrypt.compare(oldPassword, user.password);
    if (!isMatch) return res.status(400).json({ success: false, message: "Old password is incorrect" });

    user.password = await bcrypt.hash(newPassword, 10);
    await user.save();

    res.status(200).json({ success: true, message: "Password changed successfully" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};