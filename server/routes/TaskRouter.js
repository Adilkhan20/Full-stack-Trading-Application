const express = require("express");
const {
  addTask,
  GetTask,
  UpdatedTask,
  deleteTask,
} = require("../controller/Task");
const { isAuthenticated } = require("../middleware/auth");
const router = express.Router();

router.get("/gettask", isAuthenticated, GetTask);
router.post("/addtask", isAuthenticated, addTask);
router.put("/Updated/:id", isAuthenticated, UpdatedTask);
router.delete("/delete/:id", isAuthenticated, deleteTask);

module.exports = router;
