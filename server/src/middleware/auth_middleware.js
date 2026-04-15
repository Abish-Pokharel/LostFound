import jwt from "jsonwebtoken"
import { pool } from "../config/database.js"

export const authMiddleware = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization

        if (!authHeader) {
            return res.status(401).json({ message: "No token provided" })
        }

        const token = authHeader.split(" ")[1]

        const decoded = jwt.verify(token, process.env.JWT_SECRET)

        // Fetch full user from DB
        const [rows] = await pool.query(
            "SELECT id, name, email, role FROM users WHERE id = ?",
            [decoded.id]
        )

        if (rows.length === 0) {
            return res.status(404).json({ message: "User not found" })
        }

        req.user = rows[0] 

        next()

    } catch (error) {
        return res.status(403).json({ message: "Invalid token" })
    }
}