import mongoose from "mongoose"

const MONGODB_URI = process.env.MONGODB_URI

if (!MONGODB_URI) {
  // In real deployment, this should be set in Vercel project settings
  throw new Error("MONGODB_URI environment variable is not set")
}

interface MongooseCache {
  conn: typeof mongoose | null
  promise: Promise<typeof mongoose> | null
}

// Use global cache in development to avoid creating multiple connections
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const globalWithMongoose = global as any

const cached: MongooseCache = globalWithMongoose.mongoose || {
  conn: null,
  promise: null,
}

globalWithMongoose.mongoose = cached

export async function connectToDatabase() {
  if (cached.conn) {
    return cached.conn
  }

  if (!cached.promise) {
    cached.promise = mongoose.connect(MONGODB_URI, {
      dbName: process.env.MONGODB_DB || "my-camp-story",
    })
  }

  cached.conn = await cached.promise
  return cached.conn
}

