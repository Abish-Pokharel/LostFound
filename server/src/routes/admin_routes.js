import express from 'express'
import { authMiddleware } from '../middleware/auth_middleware.js'
import { adminMiddlware } from '../middleware/admin_middleware.js'
import { getUsers } from '../controllers/admin_controller.js'

const router = express.Router()

router.get('/dashboard', authMiddleware, adminMiddlware, (req, res)=>{
    res.json({
        message : 'Welcome to admin dashboard',
        user : req.user
    })
})

router.get('/users', authMiddleware, adminMiddlware, getUsers)

export default router
