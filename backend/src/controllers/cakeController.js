import Cake from "../models/cake.js";

/**
 * @desc    Create a new cake
 * @route   POST /api/cakes
 */
export const createCake = async (req, res) => {
  try {
    const cake = await Cake.create(req.body);

    res.status(201).json({
      success: true,
      data: cake
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

/**
 * @desc    Get all cakes with sorting
 * @route   GET /api/cakes
 * @query   sort=price | name | createdAt
 * @query   order=asc | desc
 */
export const getCakes = async (req, res) => {
  try {
    // query params
    const sortField = req.query.sort || "createdAt";
    const sortOrder = req.query.order === "asc" ? 1 : -1;

    const cakes = await Cake.find().sort({
      [sortField]: sortOrder
    });

    res.status(200).json({
      success: true,
      count: cakes.length,
      data: cakes
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

/**
 * @desc    Get single cake by ID
 * @route   GET /api/cakes/:id
 */
export const getCake = async (req, res) => {
  try {
    const cake = await Cake.findById(req.params.id);

    if (!cake) {
      return res.status(404).json({
        success: false,
        message: "Cake not found"
      });
    }

    res.status(200).json({
      success: true,
      data: cake
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

/**
 * @desc    Update cake
 * @route   PUT /api/cakes/:id
 */
export const updateCake = async (req, res) => {
  try {
    const cake = await Cake.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!cake) {
      return res.status(404).json({
        success: false,
        message: "Cake not found"
      });
    }

    res.status(200).json({
      success: true,
      data: cake
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

/**
 * @desc    Delete cake
 * @route   DELETE /api/cakes/:id
 */
export const deleteCake = async (req, res) => {
  try {
    const cake = await Cake.findByIdAndDelete(req.params.id);

    if (!cake) {
      return res.status(404).json({
        success: false,
        message: "Cake not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Cake deleted successfully"
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
