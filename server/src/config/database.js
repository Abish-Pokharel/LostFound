import mysql from 'mysql2/promise'

export const pool = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'lost_found',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
})

export const connectDb = async () => {
    try {
        const connection = await pool.getConnection()
        console.log('Connected to MySQL database')
        connection.release()
    } catch (err) {
        console.error('Database connection failed:', err)
        process.exit(1)
    }
}