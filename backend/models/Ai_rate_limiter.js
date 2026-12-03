import rateLimit from "express-rate-limit";
const aiLimiter = rateLimit;
windowsMs: 1 * 60 * 1000;
limit: 5,
    message: {
    message: "Too many inputs"
},

standardHeaders: true,
    legacyHeaders: false
});
