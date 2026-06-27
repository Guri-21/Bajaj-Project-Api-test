require('dotenv').config();

const config = {
  port: parseInt(process.env.PORT, 10) || 3000,
  identity: {
    userId: process.env.USER_ID || 'default_user_01011990',
    emailId: process.env.EMAIL_ID || 'user@example.com',
    collegeRollNumber: process.env.COLLEGE_ROLL_NUMBER || '00XX0000',
  },
};

module.exports = config;
