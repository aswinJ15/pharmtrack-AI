const Medicine = require('../models/Medicine');
const { sendNotification } = require('../utils/notifications');

// Add new medicine
exports.addMedicine = async (req, res) => {
  try {
    const medicine = new Medicine({
      ...req.body,
      user: req.user.userId
    });

    await medicine.save();
    res.status(201).json({
      message: 'Medicine added successfully',
      medicine
    });
  } catch (error) {
    res.status(500).json({ message: 'Error adding medicine', error: error.message });
  }
};

// Get all medicines for a user
exports.getMedicines = async (req, res) => {
  try {
    const medicines = await Medicine.find({ user: req.user.userId })
      .populate('prescribedBy', 'name');
    res.json(medicines);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching medicines', error: error.message });
  }
};

// Get single medicine
exports.getMedicine = async (req, res) => {
  try {
    const medicine = await Medicine.findOne({
      _id: req.params.id,
      user: req.user.userId
    }).populate('prescribedBy', 'name');

    if (!medicine) {
      return res.status(404).json({ message: 'Medicine not found' });
    }

    res.json(medicine);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching medicine', error: error.message });
  }
};

// Update medicine
exports.updateMedicine = async (req, res) => {
  try {
    const medicine = await Medicine.findOneAndUpdate(
      { _id: req.params.id, user: req.user.userId },
      req.body,
      { new: true, runValidators: true }
    );

    if (!medicine) {
      return res.status(404).json({ message: 'Medicine not found' });
    }

    res.json({
      message: 'Medicine updated successfully',
      medicine
    });
  } catch (error) {
    res.status(500).json({ message: 'Error updating medicine', error: error.message });
  }
};

// Delete medicine
exports.deleteMedicine = async (req, res) => {
  try {
    const medicine = await Medicine.findOneAndDelete({
      _id: req.params.id,
      user: req.user.userId
    });

    if (!medicine) {
      return res.status(404).json({ message: 'Medicine not found' });
    }

    res.json({ message: 'Medicine deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting medicine', error: error.message });
  }
};

// Update medicine schedule
exports.updateSchedule = async (req, res) => {
  try {
    const { scheduleId, taken } = req.body;
    
    const medicine = await Medicine.findOne({
      _id: req.params.id,
      user: req.user.userId
    });

    if (!medicine) {
      return res.status(404).json({ message: 'Medicine not found' });
    }

    const schedule = medicine.schedule.id(scheduleId);
    if (!schedule) {
      return res.status(404).json({ message: 'Schedule not found' });
    }

    schedule.taken = taken;
    await medicine.save();

    // Send notification if medicine is taken
    if (taken && medicine.notifications.enabled) {
      await sendNotification({
        userId: req.user.userId,
        message: `Medicine ${medicine.name} taken successfully`,
        type: 'schedule'
      });
    }

    res.json({
      message: 'Schedule updated successfully',
      medicine
    });
  } catch (error) {
    res.status(500).json({ message: 'Error updating schedule', error: error.message });
  }
};