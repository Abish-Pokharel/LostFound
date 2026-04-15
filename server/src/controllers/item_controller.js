import { pool } from '../config/database.js'

export const addLostItems = async (req, res, next) => {
    try {
        const { item_name, description, location, category, lost_date } = req.body

        const image = req.file ? req.file.filename : null   // better
        await pool.query(`
    INSERT INTO lost_items 
    (user_id, item_name, category, description, location, image, lost_date)
    VALUES (?, ?, ?, ?, ?, ?, ?)
`,
            [req.user.id, item_name, category, description, location, image, lost_date])
        res.json({
            message: "Lost item added successfully"
        })

    } catch (error) {
        next(error)
    }
}


export const addFoundItems = async (req, res, next) => {
    try {
        const { item_name, description, category, location, found_date } = req.body

        const user_id = req.user.id

        const image = req.file ? req.file.filename : null

        await pool.query(`
            INSERT INTO found_items (user_id, item_name, description, category, location, image, found_date)
            VALUES (?, ?, ?, ?, ?, ?, ?)    
            `,
            [user_id, item_name, description, category, location, image, found_date]
        )
        res.json({
            message: "Found item added successfully"
        })
    } catch (error) {
        next(error)
    }
}

export const getLostItems = async (req, res, next) => {
    try {
        const [rows] = await pool.query(`
            SELECT * FROM lost_items WHERE approval_status = 'approved' ORDER BY created_at DESC`)
        res.json(rows)
    } catch (error) {
        next(error)
    }
}

export const getFoundItems = async (req, res, next) => {
    try {
        const [rows] = await pool.query(`
            SELECT * FROM found_items WHERE approval_status = 'approved' ORDER BY created_at DESC`)
        res.json(rows)
    } catch (error) {
        next(error)
    }
}

export const searchItems = async (req, res, next) => {
    try {
        const { category = "", location = "" } = req.query

        const [lost] = await pool.query(
            `SELECT * FROM lost_items 
             WHERE approval_status = 'approved'
             AND category LIKE ? 
             AND location LIKE ?`,
            [`%${category}%`, `%${location}%`]
        )

        const [found] = await pool.query(
            `SELECT * FROM found_items 
             WHERE approval_status = 'approved'
             AND category LIKE ? 
             AND location LIKE ?`,
            [`%${category}%`, `%${location}%`]
        )

        //  Add full image URL
        const lostWithImage = lost.map(item => ({
            ...item,
            image_url: item.image
                ? `http://localhost:3000/uploads/${item.image}`
                : null
        }))

        const foundWithImage = found.map(item => ({
            ...item,
            image_url: item.image
                ? `http://localhost:3000/uploads/${item.image}`
                : null
        }))

        res.json({
            lost: lostWithImage,
            found: foundWithImage
        })

    } catch (error) {
        next(error)
    }
}

export const matchItems = async (req, res, next) => {
    try {
        const { lost_id } = req.params

        // Get lost item
        const [lostItems] = await pool.query(
            "SELECT * FROM lost_items WHERE id = ? AND approval_status = 'approved'",
            [lost_id]
        )

        if (lostItems.length === 0) {
            return res.status(404).json({ message: "Lost item not found" })
        }

        const lostItem = lostItems[0]

        // Find matching found items
        const [foundItems] = await pool.query(
            `SELECT * FROM found_items 
             WHERE approval_status = 'approved'
             AND category LIKE ?
             AND location LIKE ?`,
            [`%${lostItem.category}%`, `%${lostItem.location}%`]
        )

        // Add image URLs
        const lostWithImage = lostItems.map(item => ({
            ...item,
            image_url: item.image
                ? `http://localhost:3000/uploads/${item.image}`
                : null
        }))

        const foundWithImage = foundItems.map(item => ({
            ...item,
            image_url: item.image
                ? `http://localhost:3000/uploads/${item.image}`
                : null
        }))

        // FINAL RESPONSE (LIKE SEARCH)
        res.json({
            lost: lostWithImage,
            found: foundWithImage
        })

    } catch (error) {
        next(error)
    }
}

export const deleteItems = async (req, res, next) => {
    try {
        const { id, type } = req.params

        let table;

        if (type === "lost") {
            table = "lost_items";
        } else if (type === "found") {
            table = "found_items";
        } else {
            return res.status(400).json({
                message: "Invalid type. Must be 'lost' or 'found'"
            });
        }

        console.log(table)

        //  Check in lost_items
        const [rows] = await pool.query(
            `SELECT * FROM ${table} WHERE id = ?`,
            [id]
        )

        //  Not found anywhere
        if (rows.length === 0) {
            return res.status(404).json({
                message: `Item not found in ${table}`
            })
        }

        //  Delete from both tables
        await pool.query(`DELETE FROM ${table} WHERE id = ?`, [id])

        res.json({
            message: `Item deleted from ${table}`
        })

    } catch (error) {
        next(error)
    }
}

export const approveItems = async (req, res, next) => {
    try {
        const { id, type } = req.params

        const table = type === "lost" ? "lost_items" : "found_items"

        await pool.query(
            `UPDATE ${table} SET approval_status = 'approved' WHERE id = ?`,
            [id]
        )

        res.json({ message: "Item approved" })

    } catch (error) {
        next(error)
    }
}

export const rejectItems = async (req, res, next) => {
    try {
        const { id, type } = req.params

        const table = type === "lost" ? "lost_items" : "found_items"

        await pool.query(
            `UPDATE ${table} SET approval_status = 'rejected' WHERE id = ?`,
            [id]
        )

        res.json({ message: "Item rejected" })

    } catch (error) {
        next(error)
    }
}

export const getPendingItems = async (req, res, next) => {
    try {
        const [lost] = await pool.query(
            `SELECT l.*, u.name as user_name, u.email as user_email 
             FROM lost_items l 
             LEFT JOIN users u ON l.user_id = u.id 
             WHERE l.approval_status = 'pending'`
        )

        const [found] = await pool.query(
            `SELECT f.*, u.name as user_name, u.email as user_email 
             FROM found_items f 
             LEFT JOIN users u ON f.user_id = u.id 
             WHERE f.approval_status = 'pending'`
        )

        res.json({ lost, found })

    } catch (error) {
        next(error)
    }
}

export const claimItems = async (req, res, next) => {
    try {
        const { id, type } = req.params

        const table = type === "lost" ? "lost_items" : "found_items"

        await pool.query(
            `UPDATE ${table} SET status = 'claimed' WHERE id = ?`,
            [id]
        )

        res.json({ message: "Item marked as claimed" })

    } catch (error) {
        next(error)
    }
}
