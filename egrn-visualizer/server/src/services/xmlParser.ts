import { parseStringPromise } from 'xml2js';

export const parseXML = async (xmlData: string) => {
    try {
        const result = await parseStringPromise(xmlData, { explicitArray: false });
        return result;
    } catch (error) {
        throw new Error('Error parsing XML data');
    }
};

export const extractGeometry = (parsedXML: any) => {
    if (parsedXML && parsedXML.registry_record && parsedXML.registry_record[0].contours_location) {
        const contours = parsedXML.registry_record[0].contours_location[0];
        // Assuming contours is an array of coordinates
        return contours.coordinates ? contours.coordinates[0] : null;
    }
    return null;
};