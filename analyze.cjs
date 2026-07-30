const fs = require('fs');
const content = fs.readFileSync('src/Dashboard.jsx', 'utf8');
const lines = content.split('\n');

let returnStart = -1;
for (let i = 0; i < lines.length; i++) {
  if (lines[i].includes('return (') && i > 150) {
    returnStart = i;
    break;
  }
}

console.log('Main return at line:', returnStart + 1);

let balance = 0;
let lineBalances = [];

for (let i = returnStart; i < lines.length; i++) {
  const line = lines[i];
  const opens = (line.match(/<div\b/g) || []).length;
  const closes = (line.match(/<\/div>/g) || []).length;
  balance = balance + opens - closes;
  lineBalances.push({line: i+1, balance: balance, text: line.trim().substring(0, 80)});
}

console.log('Final balance:', balance);

console.log('\n--- Lines where balance goes negative ---');
lineBalances.filter(lb => lb.balance < 0).forEach(lb => {
  console.log('Line', lb.line + ': balance=' + lb.balance + ' - ' + lb.text);
});

console.log('\n--- Lines 415-430 ---');
for (let i = 414; i < 430 && i < lines.length; i++) {
  const lb = lineBalances.find(l => l.line === i+1);
  console.log((i+1) + ': [bal=' + (lb ? lb.balance : '?') + '] ' + lines[i].replace(/\t/g, ' '));
}
