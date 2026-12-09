const readline = require('node:readline/promises');
const { stdin: input, stdout: output } = require('node:process');
const { applyDiscount } = require('./discount');

async function main() {
  const rl = readline.createInterface({ input, output });
  try {
    const answer = await rl.question('Введите сумму (или "q" для выхода): ');
    const trimmed = answer.trim();

    if (trimmed.toLowerCase() === 'q') {
      console.log('Выход.');
      return;
    }

    if (trimmed === '') {
      console.error('Ошибка: пустой ввод. Введите число.');
      process.exitCode = 1;
      return;
    }

    const total = Number(trimmed);
    if (Number.isNaN(total)) {
      console.error('Ошибка: введите корректное число.');
      process.exitCode = 1;
      return;
    }

    const final = applyDiscount(total);
    const discount = total - final;
    console.log(`Сумма: ${total}`);
    console.log(`Скидка: ${discount}`);
    console.log(`Итого: ${final}`);
  } catch (err) {
    console.error(`Ошибка: ${err.message}`);
    process.exitCode = 1;
  } finally {
    rl.close();
  }
}

main();