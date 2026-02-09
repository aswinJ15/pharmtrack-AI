const twilio = require('twilio');
const client = twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN);
const User = require('../models/User');

const sendSMS = async (to, message) => {
  try {
    await client.messages.create({
      body: message,
      to,
      from: process.env.TWILIO_PHONE_NUMBER
    });
    return true;
  } catch (error) {
    console.error('SMS Error:', error);
    return false;
  }
};

const sendEmail = async (to, subject, content) => {
  // Implement email sending logic here
  // You can use nodemailer or other email service
  return true;
};

exports.sendNotification = async ({ userId, message, type }) => {
  try {
    const user = await User.findById(userId);
    
    if (!user) {
      throw new Error('User not found');
    }

    // Send SMS if phone number exists
    if (user.phone) {
      await sendSMS(user.phone, message);
    }

    // Send email
    await sendEmail(user.email, `PHARMTRACK ${type} Notification`, message);

    return true;
  } catch (error) {
    console.error('Notification Error:', error);
    return false;
  }
};