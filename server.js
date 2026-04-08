const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const { GoogleGenerativeAI } = require("@google/generative-ai");
const path = require('path');

const app = express();
app.use(express.json());
app.use(express.static('public'));

// База данных
const db = new sqlite3.Database('./weather_app.db');
db.run(`CREATE TABLE IF NOT EXISTS water_logs (id INTEGER PRIMARY KEY, amount INTEGER, date TEXT)`);

// Gemini Setup (ВСТАВЬ СВОЙ КЛЮЧ ТУТ)
const genAI = new GoogleGenerativeAI("ТВОЙ_GEMINI_API_KEY");

// AI Маршрут
app.post('/api/ask', async (req, res) => {
    const { prompt } = req.body;
    try {
        const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
        const result = await model.generateContent(`Ты ИИ-ассистент в Актау. Сейчас +38°C. Отвечай коротко и заботливо. Вопрос: ${prompt}`);
        const response = await result.response;
        res.json({ text: response.text() });
    } catch (error) {
        res.status(500).json({ error: "Ошибка ИИ" });
    }
});

// Вода: Получение и сохранение
app.get('/api/water', (req, res) => {
    const today = new Date().toISOString().split('T')[0];
    db.get("SELECT SUM(amount) as total FROM water_logs WHERE date = ?", [today], (err, row) => {
        res.json({ total: row ? row.total || 0 : 0 });
    });
});

app.post('/api/water', (req, res) => {
    const { amount } = req.body;
    const today = new Date().toISOString().split('T')[0];
    db.run("INSERT INTO water_logs (amount, date) VALUES (?, ?)", [amount, today], () => {
        res.json({ success: true });
    });
});

app.listen(3000, () => console.log('🚀 Сервер летит на http://localhost:3000'));