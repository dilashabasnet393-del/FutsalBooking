
const adminOnly = (req, res, next) => {

    // Check whether user is logged in and has admin role
    if (!req.user || req.user.role !== "admin") {
        return res.status(403).json({
            message: "Access denied. Admins only."
        });
    }

    next();
};

module.exports = adminOnly;
