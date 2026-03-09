const { default: mongoose } = require("mongoose");
const { user } = require("./userSchema");

const taskschema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  isCompeleted: {
    type: Boolean,
    default: false,
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
  },
  createdat: {
    type: Date,
    default: Date.now,
  },
});
const task = mongoose.model("task", taskschema);

module.exports = { task };
