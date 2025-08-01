import React from 'react';
import InputForm from './components/InputForm';
import './styles/App.css';

const App: React.FC = () => {
    return (
        <div className="App">
            <h1>Кадастровый визуализатор</h1>
            <InputForm />
        </div>
    );
}

export default App;