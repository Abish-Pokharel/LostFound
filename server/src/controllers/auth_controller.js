import dotenv from 'dotenv'
import { pool } from "../config/database.js"
import bcrypt from "bcryptjs"
import jwt from 'jsonwebtoken'
import { comparePassword, hashPassword } from '../utils/bcrypt_utils.js'

dotenv.config()

export const registerUser = async(req, res, next)=>{
try {
    const {name, email, password, role} = req.body

    if(!name || !email || !password || !role){
        return res.status(400).json({message: 'All fields are required'})
    }

    const [rows] = await pool.query('SELECT * FROM users WHERE email = ?',[email])

    if(rows.length > 0){
        return res.status(400).json({
            message: 'User already exists'
        })
    }

    const hashedPassword = await hashPassword(password)

    const result = await pool.query(`
        INSERT INTO users (name, email, password, role) VALUES (?,?,?,?)`, 
        [name, email, hashedPassword, role])
    res.status(201).json({
        message: 'User registered successfully'
    })
} catch (error) {
    next(error)
}
}


export const loginUser = async(req, res, next)=>{
try {
    const {email, password}= req.body

    const [rows] = await pool.query('SELECT * FROM users WHERE email = ?',[email])

    if(rows.length === 0){
        return res.status(400).json({message: 'Invalid credentials'})
    }

    const user = rows[0]

    const isMatch = await comparePassword(password, user.password)
    if(!isMatch){
        return res.status(400).json({message: 'Invalid password'})
    }

    const token = jwt.sign({
        id: user.id,
        role: user.role
    },process.env.JWT_SECRET, {
        expiresIn: '1d'
    })
    console.log(token)
    res.json({
        token,
        user:{
            id:user.id,
            name: user.name,
            email: user.email,
            role: user.role
        }
    })
} catch (error) {
    next(error)
}
}


export const getProfile = async(req, res, next)=>{
    try {
        res.json({
            user: req.user
        })
    } catch (error) {
        next(error)
    }
}