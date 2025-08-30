const { fileUploadService, fileDownloadService } = require('../service/fileUpload.service');

const fileUploadController = (req, res) => {
    const file = req.file;
    try {
        // console.log('file : ',file);
        const fileUpload = fileUploadService(file);
        res.status(200).json({ message: 'File uploaded successfully', fileUpload });
    } catch (error) {
        // console.error('error : ',error);
        return res.status(500).json({ error: 'Internal Server Error' });
    }
}

const fileDownloadController = (req, res) => {
    
    try {
        const fileName = req.params.fileName;
        const filePath = fileDownloadService(fileName);
        res.download(filePath);
    } catch (error) {
        console.error('Error : ', error);
        res.status(500).json(error, 'Internal Server Error');
    }
}

module.exports = {
    fileUploadController,
    fileDownloadController
}