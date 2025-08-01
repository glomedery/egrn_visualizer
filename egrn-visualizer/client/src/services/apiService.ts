import axios from 'axios';

const API_BASE_URL = 'http://localhost:8000';

export const fetchRegistryRecord = async (cadastralNumber: string) => {
    try {
        const response = await fetch(`${API_BASE_URL}/requirements/test/build_record.xml`);
        const xmlData = await response.text();
        return xmlData;
    } catch (error) {
        console.error('Error fetching registry record:', error);
        throw error;
    }
};