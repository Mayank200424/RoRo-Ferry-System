import jwt from 'jsonwebtoken';

const verifyCompanyToken = (req, res, next) => {
  try {
    const token = req.header("Authorization")?.replace("Bearer ", "");
    if (!token) {
      return res.status(401).json({ message: "No token provided" });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    console.log("Decoded token:", decoded);

    req.user = {
      id: decoded.id || decoded.companyId,
      email: decoded.email || null
    };

    console.log("req.user:", req.user);
    next();
  } catch (error) {
    console.error("Token verification error:", error.message);
    res.status(401).json({ message: "Invalid token" });
  }
};

export default verifyCompanyToken;