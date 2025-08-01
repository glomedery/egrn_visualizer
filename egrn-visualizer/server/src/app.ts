import express from 'express';
import path from 'path';
import registryRoutes from './routes/registryRoutes';
import cors from 'cors';

const app = express();
const PORT = 8000;

app.use(express.json());

// Enable CORS
app.use(cors());

// Глобальный middleware для обработки CORS
app.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Methods', 'GET,HEAD,OPTIONS,POST,PUT');
    res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept');
    next();
});

// Middleware to log incoming requests
app.use((req, res, next) => {
    console.log(`Incoming request: ${req.method} ${req.url}`);
    next();
});

// Enable CORS for static files
app.use('/requirements/test', cors());

// Middleware to add CORS headers for static files
app.use('/requirements/test', (req, res, next) => {
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Methods', 'GET,HEAD,OPTIONS');
    res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept');
    next();
});

// Serve static files from the requirements/test directory
app.use('/requirements/test', express.static(path.join(__dirname, '../../requirements/test')));

// Middleware to log static file requests
app.use('/requirements/test', (req, res, next) => {
    console.log(`Static file request: ${req.method} ${req.url}`);
    next();
});

// Routes
app.use('/api/v2/registry_records', registryRoutes);

// Тестовый маршрут для проверки CORS
app.get('/test-cors', (req, res) => {
    res.header('Access-Control-Allow-Origin', '*');
    res.send('CORS is working');
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});