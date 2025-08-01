import React, { useState } from 'react';
import { fetchRegistryRecord } from '../services/apiService';
import { parseStringPromise } from 'xml2js';

const InputForm: React.FC = () => {
    const [cadNumber, setCadNumber] = useState('');
    const [responseData, setResponseData] = useState<any>(null);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const xmlData = await fetchRegistryRecord(cadNumber);
            const jsonData = await parseStringPromise(xmlData, { explicitArray: false });
            setResponseData(jsonData);
        } catch (error) {
            console.error('Error fetching data:', error);
        }
    };

    return (
        <div>
            <form onSubmit={handleSubmit}>
                <label htmlFor="cadNumber">Введите кадастровый номер:</label>
                <input
                    type="text"
                    id="cadNumber"
                    value={cadNumber}
                    onChange={(e) => setCadNumber(e.target.value)}
                />
                <button type="submit">Получить данные</button>
            </form>
            {responseData && (
                <div>
                    <h2>Результаты:</h2>
                    <pre>{JSON.stringify(responseData, null, 2)}</pre>
                </div>
            )}
        </div>
    );
};

export default InputForm;