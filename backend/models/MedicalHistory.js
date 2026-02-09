const mongoose = require('mongoose');

const medicalHistorySchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  type: {
    type: String,
    enum: ['prescription', 'report', 'diagnosis', 'treatment'],
    required: true
  },
  date: {
    type: Date,
    required: true
  },
  doctor: {
    name: String,
    specialty: String,
    hospital: String
  },
  diagnosis: String,
  prescription: [{
    medicine: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Medicine'
    },
    dosage: String,
    duration: String
  }],
  attachments: [{
    name: String,
    url: String,
    type: String
  }],
  notes: String,
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('MedicalHistory', medicalHistorySchema);