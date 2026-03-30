const User = require('../models/User');
const jwt = require('jsonwebtoken');

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '30d' });
};

const mapUserResponse = (user) => ({
  _id: user._id,
  name: user.name,
  email: user.email,
  role: user.role,
  storeName: user.storeName,
  contactNumber: user.contactNumber,
  businessAddress: user.businessAddress,
  sellerStatus: user.sellerStatus,
});

// @desc    Register new user
// @route   POST /api/auth/register
// @access  Public
const registerUser = async (req, res) => {
  const { name, email, password, role, storeName, contactNumber, businessAddress } = req.body;

  try {
    const userExists = await User.findOne({ email });

    if (userExists) {
      return res.status(400).json({ message: 'User already exists' });
    }

    if (role === 'seller' && !storeName) {
      return res.status(400).json({ message: 'Store name is required for sellers' });
    }

    const user = await User.create({
      name,
      email,
      password,
      role,
      storeName,
      contactNumber,
      businessAddress,
      sellerStatus: role === 'seller' ? 'approved' : 'approved',
    });

    if (user) {
      res.status(201).json({
        ...mapUserResponse(user),
        token: generateToken(user._id),
      });
    } else {
      res.status(400).json({ message: 'Invalid user data' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Auth user & get token
// @route   POST /api/auth/login
// @access  Public
const loginUser = async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });

    if (user && (await user.matchPassword(password))) {
      res.json({
        ...mapUserResponse(user),
        token: generateToken(user._id),
      });
    } else {
      res.status(401).json({ message: 'Invalid email or password' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getCurrentUser = async (req, res) => {
  res.json(mapUserResponse(req.user));
};

const updateProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    const { name, storeName, contactNumber, businessAddress } = req.body;

    user.name = name ?? user.name;
    user.storeName = storeName ?? user.storeName;
    user.contactNumber = contactNumber ?? user.contactNumber;
    user.businessAddress = businessAddress ?? user.businessAddress;

    const updatedUser = await user.save();
    res.json(mapUserResponse(updatedUser));
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { registerUser, loginUser, getCurrentUser, updateProfile };
