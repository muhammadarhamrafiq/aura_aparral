import jwt from "jsonwebtoken"
import Admin from "../models/admin.model.js"

export async function adminAuth(req, res, next) {
    try {
        // if authorization header is missing or not Bearer token, return 401
        if (!req.headers.authorization || !req.headers.authorization.startsWith("Bearer ")) {
            return res.status(401).json({ message: "Unauthorized" })
        }

        const token = req.headers.authorization?.split(" ")[1]
        const decoded = jwt.verify(token, process.env.JWT_SECRET)

        // find the admin and remove password from response
        req.admin = await Admin.findById(decoded.id).select("-password")

        if (!req.admin) {
            return res.status(401).json({ message: 'Admin not found' })
        }

        next()
    } catch (error) {
        if (error.name === 'JsonWebTokenError') {
            return res.status(401).json({ message: 'Invalid token' })
        }
        if (error.name === 'TokenExpiredError') {
            return res.status(401).json({ message: 'Token expired' })
        }
        
        // Handle other errors
        console.error(error)
        return res.status(500).json({ message: 'Server error' })
    }
}