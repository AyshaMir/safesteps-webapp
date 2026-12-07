// Creates the first admin from ADMIN_NAME / ADMIN_EMAIL / ADMIN_PASSWORD in .env.
// If that email already has an account, it is only promoted when run with
// --promote-existing, and its password is reset to ADMIN_PASSWORD.
require('dotenv').config();
const bcrypt = require('bcrypt');
const mongoose = require('mongoose');
const connectDB = require('../config/db');
const User = require('../models/User');

async function run() {
  const { ADMIN_NAME, ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;
  if (!ADMIN_EMAIL || !ADMIN_PASSWORD || ADMIN_PASSWORD.length < 8) {
    throw new Error('Set ADMIN_EMAIL and ADMIN_PASSWORD (8+ characters) in server/.env');
  }
  await connectDB();
  const email = ADMIN_EMAIL.trim().toLowerCase();
  const existing = await User.findOne({ email });
  if (existing) {
    // Anyone can sign up with any email, so an existing account may belong to
    // someone else. Only promote it when asked, and give it ADMIN_PASSWORD so
    // whoever signed up with that email cannot keep using their own password.
    if (existing.role !== 'admin' && !process.argv.includes('--promote-existing')) {
      throw new Error(
        `${email} already has an account. Run again with --promote-existing only if you made that account yourself.`
      );
    }
    existing.role = 'admin';
    existing.passwordHash = await bcrypt.hash(ADMIN_PASSWORD, 10);
    // Also end any login made before this, so it cannot become an admin login
    existing.tokenVersion = (existing.tokenVersion ?? 0) + 1;
    await existing.save();
    console.log(`${email} is now an admin (password set to ADMIN_PASSWORD)`);
  } else {
    await User.create({
      name: ADMIN_NAME || 'Admin',
      email,
      passwordHash: await bcrypt.hash(ADMIN_PASSWORD, 10),
      role: 'admin',
    });
    console.log(`Admin ${email} created`);
  }
  await mongoose.disconnect();
}

run().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
