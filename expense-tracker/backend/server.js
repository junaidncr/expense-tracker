const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());

const DATA_FILE = path.join(__dirname, 'data.json');


function readExpenses() {
const rawData = fs.readFileSync(DATA_FILE, 'utf8');
return JSON.parse(rawData);
}


function writeExpenses(expenses) {
  const jsonString = JSON.stringify(expenses, null, 2);
  fs.writeFileSync(DATA_FILE, jsonString);
}

app.get('/expenses', (req, res) => {
  const expenses = readExpenses();
  res.json(expenses);
});


app.post('/expenses', (req, res) => {
 const expenses = readExpenses();
 const newExpense = {
    id: Date.now(),
    ...req.body
 };
 expenses.push(newExpense)
 writeExpenses(expenses)
 res.status(201).json(newExpense)
});

app.put('/expenses/:id', (req, res) => {
    const expenses = readExpenses();
    const id = Number(req.params.id);

    const index = expenses.findIndex(e => e.id === id);

    if (index === -1) {
        return res.status(404).json({ error: 'Expense not found'});
    }
    expenses[index] = {...expenses[index], ...req.body }
    writeExpenses(expenses);
    res.json(expenses[index]);
});

app.delete('/expenses/:id', (req, res)=> {
    const expenses = readExpenses();
    const id = Number(req.params.id);
    const updated = expenses.filter(e => e.id !== id );
    writeExpenses(updated);
    res.json({message: 'Deleted successfully'});

});

app.get('/expenses/summary', (req, res) => {
    const expenses = readExpenses();
    const summary = {};

    expenses.forEach(e=> {
        if (!summary[e.category]) summary[e.category] = 0;
        summary[e.category] += e.amount;
    });

    summary['Total'] = Object.values(summary).reduce((a,b) => a+b,0);
    res.json(summary);
});

app.listen(5000, () => console.log('Server running on port 5000'));