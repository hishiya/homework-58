console.log('#57. JavaScript homework example file');

/*
 *
 * #1
 *
 * Технічне завдання для розробки функції "generateHash"
 *
 * Задача:
 * Розробити функцію, що використовує криптографічний алгоритм SHA-256 для генерації хешу з заданого рядка. Функція має бути реалізована так, щоб її можна було легко тестувати, забезпечувати точність та безпеку генерації хешу.
 *
 * Функціональні вимоги:
 * 1. Вхідні параметри:
 *  - `input`: Рядок, який потрібно хешувати.
 *
 * 2. Вихідні дані:
 *  - Функція повертає хеш заданого рядка у форматі шістнадцяткового рядка.
 *
 * 3. Безпека:
 *  - Використання криптографічно стійкого алгоритму SHA-256.
 *
 * Технічні вимоги:
 * - Використання сучасних можливостей JavaScript (ES6+), включаючи модулі ESM для легкої інтеграції та тестування.
 * - Функція має бути написана таким чином, щоб вона могла бути експортована та використана в інших частинах програми або тестових сценаріях.
 * - Забезпечення документації коду з описом параметрів, процесу роботи та прикладами використання.
 * - Підготовка функції для можливості легкого мокування та тестування за допомогою JEST.
 *
 */

import { createHash, pbkdf2, pbkdf2Sync, randomBytes } from 'node:crypto'
import { type } from 'node:os';
console.log('Перше завдання ==> ')
function generateHash(input) {
  if (typeof input !== 'string') {
    throw new Error('Input must be a string')
  }
  
  return createHash('sha256').update(input).digest('hex')
}

try {
  const textToHash = 'Hello World';
  const result = generateHash(textToHash)

  console.log('Результат виконання першого завдання')
  console.log('Вхідний текст:', textToHash)
  console.log('Згенерований хеш', result)
  console.log('Кінець--------------------------------------------------------------------Кінець')
} catch (error) {
  console.error('Сталася помилка:', error.message)
}

// console.log(generateHash('Hello, World!'))

/*
 *
 * #2
 *
 * Технічне завдання для розробки функції "generatePasswordHash"
 *
 * Задача:
 * Розробити функцію, що використовує PBKDF2 алгоритм для генерації хешу паролю з використанням сілі. Функція повинна забезпечити високий рівень безпеки збережених паролів і бути легкою для тестування та інтеграції в більші системи.
 *
 * Функціональні вимоги:
 * 1. Вхідні параметри:
 *  - `password`: Рядок пароля, який потрібно захешувати.
 *  - `salt`: Сіль, яка використовується для генерації хешу, має бути у форматі рядка.
 *  - `iterations`: Кількість ітерацій хешування (дефолтне значення 10000).
 *  - `keylen`: Довжина ключа у байтах (дефолтне значення 64).
 *  - `digest`: Алгоритм хешування (дефолтне значення 'sha512').
 *
 * 2. Вихідні дані:
 *  - Функція повертає хеш заданого пароля у форматі шістнадцяткового рядка.
 *
 * 3. Безпека:
 *  - Використання алгоритму PBKDF2 для забезпечення стійкості до атак брутфорсом і rainbow tables.
 *
 * Технічні вимоги:
 * - Використання сучасних можливостей JavaScript (ES6+), включаючи модулі ESM для легкої інтеграції та тестування.
 * - Код має бути чистим, добре структурованим, з логічною структурою та зрозумілими назвами змінних та функцій.
 * - Підготовка функції для легкої інтеграції у тести, використовуючи JEST для мокування залежностей і перевірки поведінки функції.
 *
 */

console.log('Початок другого завдання---------------------------')
function generatePasswordHash(password, salt, iterations = 10000, keylen = 64, digest = 'sha512') {
  if (typeof password !== 'string' || typeof salt !== 'string') {
    throw new TypeError('Password and salt must be strings')
  }

  const derivedKey = pbkdf2Sync(password, salt, iterations, keylen, digest)
  return derivedKey.toString('hex')
}

try {
  console.log('Генерація пароля')

  const myPassword = 'superSecret123'
  const mySalt = randomBytes(16).toString('hex')

  console.log(`Пароль: ${myPassword}`)
  console.log(`Сіль: ${mySalt}`)

  const hash = generatePasswordHash(myPassword, mySalt)
  console.log(`Хеш ${hash}`)
} catch (error) {
  console.error('Помилка:', error.message)
}
console.log('Кінець другого завдання--------------------------------')


/*
 *
 * #3
 *
 * Технічне завдання для розробки функції "verifyPassword"
 *
 * Задача:
 * Розробити функцію, яка перевіряє відповідність введеного пароля збереженому хешу, використовуючи алгоритм PBKDF2. Функція повинна підтверджувати або спростовувати відповідність на основі переданих параметрів солі, ітерацій, довжини ключа та алгоритму хешування.
 *
 * Функціональні вимоги:
 * 1. Вхідні параметри:
 *  - `inputPassword`: Рядок, введений користувачем як пароль.
 *  - `storedHash`: Рядок, що містить збережений хеш паролю.
 *  - `salt`: Рядок, який представляє сіль, використану для генерації збереженого хешу.
 *  - `iterations`: Кількість ітерацій хешування (дефолтне значення 10000).
 *  - `keylen`: Довжина ключа у байтах (дефолтне значення 64).
 *  - `digest`: Алгоритм хешування (дефолтне значення 'sha512').
 *
 * 2. Результат:
 *  - Функція повертає булеве значення: `true`, якщо хеш введеного паролю співпадає з збереженим хешем; `false` — в інших випадках.
 *
 * 3. Безпека:
 *  - Використання надійних криптографічних методів для забезпечення захисту відомостей про паролі.
 *
 * Технічні вимоги:
 * - Використання сучасних можливостей JavaScript (ES6+), зокрема модулів ECMAScript для імпорту та експорту функцій.
 * - Чистий, добре структурований код з логічною структурою та зрозумілими назвами змінних і функцій.
 * - Підготовка функції для легкої інтеграції у тести, використовуючи JEST для мокування залежностей і перевірки поведінки функції.
 *
 */

function verifyPassword(
  inputPassword,
  storedHash,
  salt,
  iterations = 10000,
  keylen = 64,
  digest = 'sha512',
) {
  if (typeof inputPassword !== 'string' || typeof storedHash !== 'string' || typeof salt !== 'string') {
    throw new TypeError('Arguments must be strings');
  }

  const calculatedHashBuffer = pbkdf2Sync(inputPassword, salt, iterations, keylen, digest);
  const calculatedHash = calculatedHashBuffer.toString('hex');

  console.log('Очікуємо:', storedHash);
  console.log('Отримали:', calculatedHash);

  return calculatedHash === storedHash;
}

try {
  const password = 'superSecret123';
  const salt = 'myUniqueSalt'; 

  const validHash = pbkdf2Sync(password, salt, 10000, 64, 'sha512').toString('hex');

  console.log('--- Підготовка даних ---');
  console.log('Пароль:', password);
  console.log('Сіль:', salt);
  console.log('Правильний хеш:', validHash.substring(0, 20) + '...'); 

  console.log('\n--- Тест 1: Правильний пароль ---');
  const isMatch = verifyPassword(password, validHash, salt);
  console.log('Результат:', isMatch); 

  console.log('\n--- Тест 2: Неправильний пароль ---');
  const isMatchWrong = verifyPassword('wrongPassword', validHash, salt);
  console.log('Результат:', isMatchWrong); 

} catch (error) {
  console.error('Помилка:', error.message);
}



export { generateHash, generatePasswordHash, verifyPassword };
