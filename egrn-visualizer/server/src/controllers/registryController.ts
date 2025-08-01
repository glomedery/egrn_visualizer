import { Request, Response } from 'express';

export const getRegistryRecord = async (req: Request, res: Response) => {
    console.log('Received request for registry record');
    try {
        // Fixed XML response
        const fixedXml = `<?xml version="1.0" encoding="UTF-8"?>
        <RegistryRecord>
            <Record>
                <ID>12345</ID>
                <Name>Example Record</Name>
            </Record>
        </RegistryRecord>`;

        console.log('Sending fixed XML response:', fixedXml);
        res.status(200).send(fixedXml);
    } catch (error) {
        console.error('Error generating fixed XML:', error);
        res.status(500).json({
            success: false,
            message: 'Error generating fixed XML',
            error: (error as Error).message
        });
    }
};