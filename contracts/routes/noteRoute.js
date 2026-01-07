const express = require("express");
const {
  getAllNotes,
  getNote,
  newNote,
  updateNote,
  deleteNote,
} = require("../controllers/noteController");

const router = express.Router();

router.route("/")
  .get(getAllNotes)
  .post(newNote);

router.route("/:id")
  .get(getNote)
  .put(updateNote)
  .delete(deleteNote);

module.exports = router;