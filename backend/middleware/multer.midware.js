import multer from 'multer';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const _filePath = fileURLToPath(import.meta.url);
const __dirname = dirname(_filePath);

const uploadDir = join(__dirname, '..', '/public/uploads');
if (!fs.existsSync(uploadDir)) {
    fs.mkdir(uploadDir, { recursive: true }, (error) => {
        if (error) {
            console.log(`Failed to create directory for uploads: ${error}`);
        }
    });
}
console.log("Upload directory verification:", uploadDir); // debug

const fileStorage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, uploadDir);
    },
    filename: function (req, file, cb) {
        const suffix = Date.now() + '_' + Math.round(Math.random() * 1e9);
        cb(null, suffix + '_' + file.originalname);
    }
});

const uploads = multer({ storage: fileStorage });

export { uploads };