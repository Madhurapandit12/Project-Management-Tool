const router = require('express').Router();
const Task = require('../models/Task');

router.post('/', async (req, res) => {
  res.json(await Task.create(req.body));
});

router.get('/:projectId', async (req, res) => {
  res.json(await Task.find({ projectId: req.params.projectId }));
});

module.exports = router;
