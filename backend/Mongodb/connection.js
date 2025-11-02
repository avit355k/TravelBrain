const mongoose = require('mongoose')

// Use environment variable when available; fall back to the hard-coded URL
const url = process.env.MONGO_URL || "mongodb+srv://avit355k_db_user:08uvxg0pXhGtH985@blogapp.ruq7lqo.mongodb.net/BlogApp"

// Optional: avoid strictQuery deprecation warnings in newer mongoose versions
try {
  mongoose.set('strictQuery', false)
} catch (e) {
  // ignore if not supported
}

// Connect using async/await so errors are properly caught
const mongoConnection = async () => {
  try {
    // mongoose.connect returns a promise; don't pass deprecated options
    await mongoose.connect(url)
    console.log('MongoDB Connected')
    return mongoose.connection
  } catch (error) {
    console.error('Error while connecting mongoDB:', error)
    // rethrow so callers can handle it if needed
    throw error
  }
}

module.exports = mongoConnection