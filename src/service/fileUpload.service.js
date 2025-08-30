const fs = require('fs');
const path = require('path');

const fileUploadService = (file) => {
    // console.log('dir : ',__dirname);
    const filePath = path.join(__dirname, '../uploads', file.originalname);
    fs.writeFileSync(filePath, file.buffer);
    return filePath;
}

const fileDownloadService = (fileName) => {
    const filePath = path.join(__dirname, '../uploads', fileName);
    if (fs.existsSync(filePath)) {
        return filePath;
    } else {
        throw new Error('File not found !!');
    }
}

module.exports = {
    fileUploadService,
    fileDownloadService
}