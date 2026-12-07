const mongoose = require("mongoose");

// All delivery instances reserve from the same quarter-hour bucket. The
// unique _id also protects concurrent upserts when the bucket first opens.
const windowMs = 15 * 60 * 1000;
const limit = 60;
const budgetSchema = new mongoose.Schema({
  _id: Number,
  used: Number,
  expiresAt: { type: Date, expires: 0 },
}, { versionKey: false });
const Budget = mongoose.model("ContactBudget", budgetSchema);

async function reserveContact(now = Date.now()) {
  const bucket = Math.floor(now / windowMs);
  const available = { _id: bucket, used: { $lt: limit } };
  try {
    await Budget.updateOne(
      available,
      { $inc: { used: 1 }, $setOnInsert: { expiresAt: new Date((bucket + 2) * windowMs) } },
      { upsert: true }
    ).exec();
    return true;
  } catch (error) {
    if (error.code !== 11000) throw error;
    // Another instance may have created a still-available bucket concurrently.
    const result = await Budget.updateOne(available, { $inc: { used: 1 } }).exec();
    return result.nModified === 1;
  }
}

module.exports = { reserveContact };
