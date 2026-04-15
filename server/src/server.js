import express from 'express'
import cors from 'cors'
import { connectDb } from './config/database.js'
import authroutes from './routes/auth_routes.js'
import adminRoutes from './routes/admin_routes.js'
import itemRoutes from './routes/item_routes.js'

const app = express();
app.use(express.json())

const PORT = process.env.PORT || 3000

app.use(cors({
   origin: "*"
}))

connectDb()

app.use('/api/auth', authroutes)
app.use('/api/admin', adminRoutes)
app.use('/api/items',itemRoutes)
app.use("/uploads", express.static("uploads"))

 app.listen(PORT, ()=>{
    console.log(`Server is running at http://localhost:${PORT}`)
 })