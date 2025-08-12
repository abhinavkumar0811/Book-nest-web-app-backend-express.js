import multer from 'multer';
import fs from 'fs'
import { fileURLToPath } from 'url';
import { dirname, join, path } from 'path';


const _filePath = fileURLToPath(import.meta.url);
const __dirname = dirname(_filePath);


try {
    const uploadDir = join(__dirname, '..', '/public/uploads');
        if(!fs.existsSync(uploadDir)){
            fs.mkdir(uploadDir, {recursive: true}, (error) =>{
                if(error){
                    console.log(`field to create directry for storing the server side file uploads :: ${error}`);
                }
            })
        }
    
        console.log("upload directry varification :: ", uploadDir)  // for  debug
    
    
    const fileStorage = multer.diskStorage({
    
        destination: function(req, file, cb){
            cb(null, uploadDir)
        },
    
        filename: function( req, file , cb){
            const suffix = Date.now() + '_' + Math.round(Math.random() * 1e9);
            cb(null, suffix + '_' + file.originalname)
        }
    
    })
} catch (error) {
    console.log('something error in the multer midware', error)
}

const uploads = multer({storage: fileStorage});

export {uploads}