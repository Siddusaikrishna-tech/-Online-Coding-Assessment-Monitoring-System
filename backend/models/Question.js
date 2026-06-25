const mongoose = require('mongoose');

const QuestionSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  difficulty: { type: String, required: true },
  example: { type: String }
});

module.exports = mongoose.model('Question', QuestionSchema);
