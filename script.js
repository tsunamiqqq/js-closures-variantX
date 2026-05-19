// --- 1. Логіка Банківської системи (Замикання) ---
function createAccount(owner, initialBalance = 0) {
    let balance = initialBalance;
    let transactionHistory = [];

    const _recordTransaction = (type, amount) => {
        transactionHistory.push({
            id: Date.now().toString(36) + Math.random().toString(36).substring(2),
            timestamp: new Date().toLocaleString(),
            type: type,
            amount: amount
        });
    };

    return {
        deposit: function(amount) {
            if (amount <= 0) throw new Error("Сума має бути більшою за нуль.");
            balance += amount;
            _recordTransaction('deposit', amount);
            return balance;
        },
        withdraw: function(amount) {
            if (amount <= 0) throw new Error("Сума має бути більшою за нуль.");
            if (amount > balance) throw new Error("Недостатньо коштів.");
            balance -= amount;
            _recordTransaction('withdraw', amount);
            return balance;
        },
        getTransactionHistory: () => [...transactionHistory],
        getBalance: () => balance,
        getOwner: () => owner
    };
}

// --- 2. Інтерактивне меню ---
const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const myAccount = createAccount("Maximka", 1000);

function showMenu() {
    console.log(`\n--- Рахунок: ${myAccount.getOwner()} | Баланс: ₴${myAccount.getBalance()} ---`);
    console.log("1. Поповнити");
    console.log("2. Зняти");
    console.log("3. Історія транзакцій");
    console.log("4. Вихід");
}
    
function askQuestion(query) {
    return new Promise(resolve => rl.question(query, resolve));
}

async function showMenu() {
    console.log(`\n--- Рахунок: ${myAccount.getOwner()} | Баланс: ₴${myAccount.getBalance()} ---`);
    console.log("1. Поповнити | 2. Зняти | 3. Історія | 4. Вихід");
    
    const option = await askQuestion('Оберіть дію: ');
    
    switch (option.trim()) {
        case '1':
            const dep = await askQuestion('Сума поповнення: ');
            try {
                myAccount.deposit(parseFloat(dep));
                console.log('✅ Успішно!');
            } catch (e) { console.log('❌ ' + e.message); }
            break;
        case '2':
            const withdr = await askQuestion('Сума зняття: ');
            try {
                myAccount.withdraw(parseFloat(withdr));
                console.log('✅ Успішно!');
            } catch (e) { console.log('❌ ' + e.message); }
            break;
        case '3':
            console.table(myAccount.getTransactionHistory());
            break;
        case '4':
            console.log('До побачення!');
            rl.close();
            return; // Вихід з функції
        default:
            console.log('⚠️ Невірний вибір.');
    }
    showMenu(); // Рекурсивний виклик після завершення дії
}

// Запуск
console.log("Систему банку завантажено.");
showMenu();