import { Router } from 'express';
import { getRegistryRecord } from '../controllers/registryController';
import path from 'path';
import fs from 'fs';

const router = Router();

// Route to handle registry record requests
router.get('/:cadNumber', getRegistryRecord);

router.get('/requirements/test/build_record.xml', (req, res) => {
    const filePath = path.join(__dirname, '../../requirements/test/build_record.xml');

    console.log(`Attempting to serve file: ${filePath}`);

    try {
        if (fs.existsSync(filePath)) {
            console.log(`File exists: ${filePath}`);
            fs.access(filePath, fs.constants.R_OK, (err) => {
                if (err) {
                    console.error(`No read access to file: ${filePath}`);
                    res.status(403).send('Forbidden: No read access to file');
                } else {
                    console.log(`Serving file: ${filePath}`);
                    res.sendFile(filePath, (sendErr) => {
                        if (sendErr) {
                            console.error(`Error sending file: ${sendErr.message}`);
                            res.status(500).send('Error sending file');
                        } else {
                            console.log(`File successfully sent: ${filePath}`);
                        }
                    });
                }
            });
        } else {
            console.error(`File not found: ${filePath}`);
            res.status(404).send('File not found');
        }
    } catch (error) {
        const err = error as Error;
        console.error(`Unexpected error: ${err.message}`);
        res.status(500).send('Internal Server Error');
    }
});

export default router;