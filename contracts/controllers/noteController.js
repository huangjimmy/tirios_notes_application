const crypto = require('crypto');
const asyncErrorHandler = require("../middlewares/helpers/asyncErrorHandler");
const ErrorHandler = require("../utils/errorHandler");

const notesMemoryStore = new Map();

// Create New Note
exports.newNote = asyncErrorHandler(async (req, res, next) => {
  const { title, content } = req.body;

  if (!title || !content) {
    return next(new ErrorHandler("Both title and content are required", 400));
  }

  const id = crypto.randomUUID(); 

  const date = new Date();

  const newNote = {
    id,
    title,
    content,
    createdAt: date,
    updatedAt: date,
  };
  
  notesMemoryStore.set(id, newNote);

  res.status(201).json({
    success: true,
    note: newNote,
  });
});

exports.getAllNotes = asyncErrorHandler(async (req, res, next) => {
  const notes = Array.from(notesMemoryStore.values());

  res.status(200).json({
    success: true,
    notes,
  });
});

exports.updateNote = asyncErrorHandler(async (req, res, next) => {
  const { title, content } = req.body;
  const { id } = req.params;

  const note = notesMemoryStore.get(id);

  if (!note) {
      return next(new ErrorHandler("Note Not Found", 404));
  }

  const isNil = (val) => val === undefined || val === null;

  if (isNil(title) && isNil(content)) {
      return res.status(200).json({
          success: true,
          message: "Note is not updated because both title and content are null",
          note
      });
  }

  const updatedNote = {
      ...note,
      title: title !== undefined ? title : note.title,
      content: content !== undefined ? content : note.content,
      updatedAt: new Date()
  };

  notesMemoryStore.set(id, updatedNote);

  res.status(200).json({
      success: true,
      note: updatedNote,
  });
});

exports.getNote = asyncErrorHandler(async (req, res, next) => {
  const note = notesMemoryStore.get(req.params.id);

  if (!note) {
    return next(new ErrorHandler("Note Not Found", 404));
  }

  res.status(200).json({
    success: true,
    note,
  });
});

exports.deleteNote = asyncErrorHandler(async (req, res, next) => {
  const { id } = req.params;
  const note = notesMemoryStore.get(id);

  if (!note) {
      return next(new ErrorHandler("Note Not Found", 404));
  }

  notesMemoryStore.delete(id);

  res.status(200).json({
      success: true,
      message: "Note deleted successfully",
  });
});