const express = require('express');
const router = express.Router();
const medicineController = require('../controllers/medicineController');
const auth = require('../middleware/auth');

router.use(auth); // Protect all routes

router.post('/', medicineController.addMedicine);
router.get('/', medicineController.getMedicines);
router.get('/:id', medicineController.getMedicine);
router.patch('/:id', medicineController.updateMedicine);
router.delete('/:id', medicineController.deleteMedicine);
router.patch('/:id/schedule', medicineController.updateSchedule);

module.exports = router;