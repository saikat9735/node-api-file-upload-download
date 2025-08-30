const express = require('express');
const cors = require('cors');
const PORT = process.env.SERVER_PORT || 3000;
const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(
    cors({
        origin: `${PORT}`, // Allow all origins
        methods: 'GET,POST,PUT,PATCH,DELETE', // Allow specific HTTP methods
        allowedHeaders: 'Content-Type, Authorization', // Allow specific headers
        preflightContinue: false, // Do not pass the preflight request to the next handler
        optionsSuccessStatus: 204, // Respond with 204 for preflight requests
    }),
);

require('dotenv').config();



const fileUploadRouter = require('./router/fileUpload.router');
app.use('/api/file', fileUploadRouter);


app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});