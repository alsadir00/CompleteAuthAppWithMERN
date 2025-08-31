import jwt from "jsonwebtoken";

const userAuth = async (req, res, next) => {
    const { token } = req.cookies;
    if (!token) {
        return res.json({ success: false, message: "NOT AUTHORIZED" });
    }
    try {
        const decoded = await jwt.verify(token, process.env.MY_SECRET);
        if (decoded.id) {
            req.userId = decoded.id; // ✅ SAFELY add your custom value here
        } else {
            return res.json({ success: false, message: "NOT AUTHORIZED" });
        }
        next();
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
};

export default userAuth


// re_4BDCUie6_JhghKW3NgkD3W5XLrXBG4Nec