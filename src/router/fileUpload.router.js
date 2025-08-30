const router = require('express').Router();
const multer = require('multer');

const { fileUploadController, fileDownloadController } = require('../controller/fileUpload.controller');
const storage = multer.memoryStorage();
const upload = multer({ storage });
router.post('/upload', upload.single('resume'), fileUploadController);
router.get('/download/:fileName', fileDownloadController);

module.exports = router;
