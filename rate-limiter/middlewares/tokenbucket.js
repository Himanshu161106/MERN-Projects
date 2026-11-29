import { BUCKET_CAPACITY, REFILL_RATE } from '../constants/tokenbucket.js'

// Store buckets for individual users
const buckets = new Map();

export default (req, res, next) => {

    // Identify user (IP address for this example)
    const userId = req.ip;

    const now = Date.now();

    // Get existing bucket
    let bucket = buckets.get(userId);

    // Create bucket for new user
    if (!bucket) {
        bucket = {
            tokens: BUCKET_CAPACITY,
            lastRefillTime: now
        };
    }

    // Calculate elapsed time in seconds
    const elapsedTime = (now - bucket.lastRefillTime) / 1000;

    // Calculate tokens to refill
    const tokensToAdd = elapsedTime * REFILL_RATE;

    // Refill bucket, respecting maximum capacity
    bucket.tokens = Math.min(
        BUCKET_CAPACITY,
        bucket.tokens + tokensToAdd
    );

    // Update refill timestamp
    bucket.lastRefillTime = now;

    buckets.set(userId, bucket);


    // Check token availability
    if (bucket.tokens >= 1) {

        // Consume one token
        bucket.tokens -= 1;
        next();

    } else {
        res.status(429).json({
            message: "Too many requests. Try again later."
        });

        return
    }
}