const auth = (req, res, next) => {
    const token = req.headers['authorization'];

    // Simple token check
    if (token === "valid_token") {
        console.log("User authenticated");
        next();
    } else {
        console.log("Authentication failed");
        return res.status(401).json({
            success: false,
            message: "Unauthorized access"
        });
    }
};

module.exports = auth;