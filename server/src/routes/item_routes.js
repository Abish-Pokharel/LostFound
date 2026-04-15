import express from 'express'
import { authMiddleware } from '../middleware/auth_middleware.js'
import { addFoundItems, addLostItems, approveItems, claimItems, deleteItems, getFoundItems, getLostItems, getPendingItems, matchItems, rejectItems, searchItems } from '../controllers/item_controller.js'
import { adminMiddlware } from '../middleware/admin_middleware.js'
import { upload } from '../middleware/upload_middleware.js'

const router = express.Router()


// Add Items
router.post('/lost',authMiddleware, upload.single('image') , addLostItems)
router.post('/found',authMiddleware, upload.single('image') , addFoundItems)


// Get Items
router.get('/lost',authMiddleware, getLostItems)
router.get('/found',getFoundItems)

// Search & match items
router.get('/search', searchItems)
router.get('/match/:id', matchItems)

// Admin
router.get('/pending', authMiddleware, adminMiddlware, getPendingItems)
router.put('/approve/:type/:id', authMiddleware, adminMiddlware, approveItems)
router.put('/reject/:type/:id', authMiddleware, adminMiddlware, rejectItems)
router.delete('/delete/:type/:id', authMiddleware,adminMiddlware, deleteItems)

// Claim
router.put('/claim/:type/:id', authMiddleware, claimItems)

export default router


