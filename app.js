import express from 'express';
import redis from './redis.js';

const app = express();
const maxAllowedReq = 5;  
const maxTime = 10;       


// middleware 
app.use(async (req, res, next) => {
    try {
        let myIP = req.ip || req.socket.remoteAddress;

        
        if (myIP === '::1') myIP = '127.0.0.1';

        if (!myIP) return res.status(500).json({ message: "Cannot detect IP" });

        
        const requestCount = await redis.incr(myIP);

       
        if (requestCount === 1) {
            await redis.expire(myIP, maxTime);
        }

        console.log(`IP ${myIP} has made ${requestCount} requests`);

        // Block if limit exceeded
        if (requestCount > maxAllowedReq) {
            console.error('Too many requests from', myIP);
            return res.status(429).json({ message: "Too many requests" });
        }

        next();
    } 
    catch (err) {
        console.error('Rate limiter error:', err);
        next(err);
    }
});

// Test route
app.get('/', (req, res) => {
    console.log("Received a request");
    res.status(200).json({ message: "working" });
});

// Debug route to check live Redis counters
app.get('/debug/redis', async (req, res) => {
    try {
        const keys = await redis.keys('*');
        const data = {};
        for (const key of keys) {
            data[key] = { 
                count: await redis.get(key), 
                ttl: await redis.ttl(key)
            };
        }
        res.json(data);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

export default app;