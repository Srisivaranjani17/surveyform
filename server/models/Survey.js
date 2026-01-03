const mongoose = require('mongoose');

const OptionSchema = new mongoose.Schema({
    text: { type: String, required: true }
});

const QuestionSchema = new mongoose.Schema({
    text: { type: String, required: true },
    type: { type: String, enum: ['short-answer', 'multiple-choice'], required: true },
    options: [OptionSchema] // Only for multiple-choice
});

const SurveySchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: String,
    questions: [QuestionSchema],
    creator: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Survey', SurveySchema);
