import multer from "multer";
import path from "path";

const storage = multer.diskStorage({
    destination : function(req, file, cb){
        cb(null, 'uploads/')
    },
    filename : function(req, file, cb){
        const uniqueSuffix = Date.now() + path.extname(file.originalname)
        cb(null, uniqueSuffix)
    }
})

const fileFilter = (req, file, cb)=>{
    const allowedTypes = ['image/jpeg', 'image/png', 'image/jpg']
    if(allowedTypes.includes(file.mimetype)){
        cb(null, true)
    }else {
        cb(new Error('Invalid file type. Only JPEG, PNG, and JPG are allowed.'), false)
    }
}

export const upload = multer({storage, fileFilter})