const express = require('express');
const router = express.Router();
const congregationController = require('../controllers/congregationController');

router.get('/', congregationController.getAllCongregations);
router.get('/:id', congregationController.getCongregationById);

module.exports = router;
