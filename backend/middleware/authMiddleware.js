import jwt from "jsonwebtoken";

/**
 * Middleware pour vérifier le token JWT
 */
export const authenticateToken = (req, res, next) => {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1]; // Format: "Bearer <token>"

  if (!token) return res.status(401).json({ error: "Access denied, token missing!" });

  jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
    if (err) return res.status(403).json({ error: "Invalid or expired token!" });
    req.user = user; // Ajoute les infos de l’utilisateur à req
    next();
  });
};
