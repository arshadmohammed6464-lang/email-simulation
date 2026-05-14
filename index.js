const express = require('express');
const { v4: uuidv4 } = require('uuid');
const app = express();

app.use(express.json());

let accounts = [];
let interactions = [];

// 1. Create Account
app.post('/api/accounts', (req, res) => {
    const { email } = req.body;
    const newAccount = {
        id: uuidv4(),
        email: email,
        status: 'enabled',
        dailyLimit: 5,
        sentToday: 0,
        reputation: 0
    };
    accounts.push(newAccount);
    res.status(201).json(newAccount);
});

// 2. Simulation Logic
const startSimulation = () => {
    if (accounts.length < 2) return "Kam se kam 2 accounts chahiye!";
    
    accounts.forEach(sender => {
        if (sender.sentToday < sender.dailyLimit) {
            const receiver = accounts.find(a => a.id !== sender.id);
            if (receiver) {
                interactions.push({ sender: sender.email, receiver: receiver.email, time: new Date() });
                sender.sentToday++;
                sender.reputation += 0.1;
            }
        }
    });
    return "Simulation Done!";
};

app.post('/api/engine/start', (req, res) => {
    const result = startSimulation();
    res.json({ message: result });
});

// 3. Status API
app.get('/api/analytics', (req, res) => {
    res.json(accounts);
});

const PORT = 3000;
app.listen(PORT, () => {
console.log(Server running on http://localhost:${PORT});    
});