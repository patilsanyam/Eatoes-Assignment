const MenuItem = require("../models/MenuItem");

/**
 * GET /api/menu
 * Filters: category, availability, minPrice, maxPrice
 */
exports.getMenu = async (req, res, next) => {
  try {
    const { category, availability, minPrice, maxPrice } = req.query;
    const filter = {};

    if (category) filter.category = category;

    if (availability !== undefined)
      filter.isAvailable = availability === "true";

    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = Number(minPrice);
      if (maxPrice) filter.price.$lte = Number(maxPrice);
    }

    const items = await MenuItem.find(filter).sort({ createdAt: -1 });
    res.json(items);
  } catch (err) {
    next(err);
  }
};

/**
 * GET /api/menu/search?q=burger
 */
exports.searchMenu = async (req, res, next) => {
  try {
    const { q } = req.query;
    if (!q) return res.status(400).json({ message: "Search query required" });

    const items = await MenuItem.find({
      $text: { $search: q }
    });

    res.json(items);
  } catch (err) {
    next(err);
  }
};

/**
 * GET /api/menu/:id
 */
exports.getMenuItemById = async (req, res, next) => {
  try {
    const item = await MenuItem.findById(req.params.id);
    if (!item)
      return res.status(404).json({ message: "Menu item not found" });

    res.json(item);
  } catch (err) {
    next(err);
  }
};

/**
 * POST /api/menu
 */
exports.createMenuItem = async (req, res, next) => {
  try {
    const item = await MenuItem.create(req.body);
    res.status(201).json(item);
  } catch (err) {
    next(err);
  }
};

/**
 * PUT /api/menu/:id
 */
exports.updateMenuItem = async (req, res, next) => {
  try {
    const item = await MenuItem.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!item)
      return res.status(404).json({ message: "Menu item not found" });

    res.json(item);
  } catch (err) {
    next(err);
  }
};

/**
 * DELETE /api/menu/:id
 */
exports.deleteMenuItem = async (req, res, next) => {
  try {
    const item = await MenuItem.findByIdAndDelete(req.params.id);
    if (!item)
      return res.status(404).json({ message: "Menu item not found" });

    res.json({ message: "Menu item deleted successfully" });
  } catch (err) {
    next(err);
  }
};

/**
 * PATCH /api/menu/:id/availability
 */
exports.toggleAvailability = async (req, res, next) => {
  try {
    const item = await MenuItem.findById(req.params.id);
    if (!item)
      return res.status(404).json({ message: "Menu item not found" });

    item.isAvailable = !item.isAvailable;
    await item.save();

    res.json(item);
  } catch (err) {
    next(err);
  }
};
