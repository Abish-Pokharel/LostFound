import { pool } from '../config/database.js'

export const getUsers = async (req, res, next) => {
    try {
        const [rows] = await pool.query('SELECT id, name, email, role FROM users WHERE role = ?', ['user'])
        res.json(rows)
    } catch (error) {
        next(error)
    }
}
