const mongoose = require('mongoose');

const medicineSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  name: {
    type: String,
    required: true,
    trim: true
  },
  dosage: {
    type: String,
    required: true
  },
  frequency: {
    times: Number,
    period: {
      type: String,
      enum: ['daily', 'weekly', 'monthly']
    }
  },
  schedule: [{
    time: String,
    taken: Boolean,
    date: Date
  }],
  startDate: {
    type: Date,
    required: true
  },
  endDate: Date,
  description: String,
  sideEffects: [String],
  prescribedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  expiryDate: Date,
  remainingQuantity: Number,
  notifications: {
    enabled: {
      type: Boolean,
      default: true
    },
    methods: [{
      type: String,
      enum: ['email', 'sms', 'push']
    }]
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Medicine', medicineSchema);