const router = require("express").Router();
const c = require("../controllers/menu.controller");

router.get("/", c.getMenu);
router.get("/search", c.searchMenu);
router.get("/:id", c.getMenuItemById);
router.post("/", c.createMenuItem);
router.put("/:id", c.updateMenuItem);
router.delete("/:id", c.deleteMenuItem);
router.patch("/:id/availability", c.toggleAvailability);

module.exports = router;
