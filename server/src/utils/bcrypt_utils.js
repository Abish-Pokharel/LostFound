import bcrypt from "bcryptjs";

export const hashPassword = async(password)=>{
    try {
        return await bcrypt.hash(password,10)
    } catch (error) {
        return res.status(500).json({
            error: error.message,
            message: "Error hashing password"
        })
    }
}


export const comparePassword = async(password, hashedPassword)=>{
    try {
        return await bcrypt.compare(password, hashedPassword)       
        
    } catch (error) {
        console.log(error)
    }
}