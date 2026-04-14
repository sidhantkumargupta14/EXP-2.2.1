const logger = (req, res, next) => {
    const time = new Date().toISOString();
    console.log(`[${time}] ${req.method} ${req.url}`);
    
    next(); // pass control to next middleware
};

module.exports = logger;