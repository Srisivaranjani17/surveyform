const router = require('express').Router();
const Survey = require('../models/Survey');
const Response = require('../models/Response');
const auth = require('../middleware/authMiddleware');

// Create Survey
router.post('/', auth, async (req, res) => {
    try {
        const { title, description, questions } = req.body;
        const newSurvey = new Survey({
            title,
            description,
            questions,
            creator: req.user.id
        });
        await newSurvey.save();
        res.json(newSurvey);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Get all surveys
router.get('/', auth, async (req, res) => {
    try {
        const surveys = await Survey.find().populate('creator', 'username');
        res.json(surveys);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Get single survey
router.get('/:id', auth, async (req, res) => {
    try {
        const survey = await Survey.findById(req.params.id).populate('creator', 'username');
        if (!survey) return res.status(404).json({ message: "Survey not found" });
        res.json(survey);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Submit Response
router.post('/:id/response', auth, async (req, res) => {
    try {
        const { answers } = req.body;
        const newResponse = new Response({
            surveyId: req.params.id,
            answers
        });
        await newResponse.save();
        res.json({ message: "Response submitted" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Get Results (Analytics) - Only Creator
router.get('/:id/results', auth, async (req, res) => {
    try {
        const survey = await Survey.findById(req.params.id);
        if (!survey) return res.status(404).json({ message: "Survey not found" });

        if (survey.creator.toString() !== req.user.id) {
            return res.status(403).json({ message: "Not authorized to view results" });
        }

        const responses = await Response.find({ surveyId: req.params.id });
        res.json({ survey, responses });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
