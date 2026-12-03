const inputText = document.getElementById("inputText");
const testButton = document.getElementById("testButton");
const findButton = document.getElementById("findButton");
const results = document.getElementById("results");

const testText = `   Привет!   Срочная  РЕКЛАМА нового курса.
Контакты менеджера: ivan.petrov@example.com, support@shop-test.ru (дубль: ivan.petrov@example.com).
Телефоны: +7 (999) 123-45-67, 8-800-555-35-35 и +7 905 111 22 33.

<p>Ссылки:</p> https://developer.mozilla.org/ru/docs/Web/JavaScript и http://example.org/promo?id=42
Цены: базовый тариф 1500 ₽, расширенный 4 990 руб., скидка 250$ только сегодня!
Это не спам, всё абсолютно Бесплатно!`;
testButton.addEventListener("click", function() {
inputText.value = testText;
});

function findData() {

const text = inputText.value;

const emails = text.match(/[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g) || [];

const urls = text.match(/https?:\/\/[^\s,<>]+/g) || [];

const phones = text.match(/(?:\+7|8)[\s(-]*\d{3}[\s)-]*\d{3}[\s-]*\d{2}[\s-]*\d{2}/g) || [];

const prices = text.match(/\d+(?:[ \t]\d{3})*(?:[.,]\d+)?\s*(?:₽|руб\.?|\\$)/gi) || [];

const uniqueEmails = [...new Set(emails)];
const uniqueUrls = [...new Set(urls)];
const uniquePhones = [...new Set(phones)];
const uniquePrices = [...new Set(prices)];

results.innerHTML = '';

showCategory('Email', uniqueEmails);
showCategory('Телефоны', uniquePhones);
showCategory('Ссылки', uniqueUrls);
showCategory('Цены', uniquePrices);
}

function showCategory(title, items) {

const heading = document.createElement('h3');
heading.textContent = `${title} (${items.length})`;
results.appendChild(heading);

if (items.length === 0) {
    const paragraph = document.createElement('p');
    paragraph.textContent = 'Не найдено';
    results.appendChild(paragraph);
    return;
}

const list = document.createElement('ul');

items.forEach(function(item) {
    const li = document.createElement('li');
    li.textContent = item;
    list.appendChild(li);
});

results.appendChild(list);
}

findButton.addEventListener("click", findData);

const cleanButton = document.getElementById('cleanButton');
const cleanedText = document.getElementById('cleanedText');
const statistics = document.getElementById('statistics');

function cleanText() {

const originalText = inputText.value;

let text = originalText.replace(/<[^>]+>/g, '');

text = text.replace(/[ \t]+/g, ' ');

text = text.replace(/^[ \t]+|[ \t]+$/gm, '');

text = text.replace(/\n{3,}/g, '\n\n');

text = text.replace(/реклама|спам|бесплатно/gi, '***');

cleanedText.textContent = text;

cleanedText.style.whiteSpace = 'pre-wrap';

const before = originalText.length;
const after = text.length;
const deleted = before - after;

statistics.textContent =
`Было символов: ${before} | Осталось: ${after} | Удалено: ${deleted}`;
}

cleanButton.addEventListener('click', cleanText);

const searchInput = document.getElementById('searchInput');
const caseSensitive = document.getElementById('caseSensitive');
const matchCount = document.getElementById('matchCount');
const preview = document.getElementById('preview');

function escapeRegex(str) {
    return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function highlightText() {

const text = inputText.value;
const query = searchInput.value;

preview.innerHTML = '';

if (query === '') {
preview.textContent = text;
matchCount.textContent = 'Найдено совпадений: 0';
return;
}

const safeQuery = escapeRegex(query);

const flags = caseSensitive.checked ? 'g' : 'gi';

const regex = new RegExp(`(${safeQuery})`, flags);

const parts = text.split(regex);

let count = 0;

parts.forEach(function(part, index) {

if (index % 2 === 1) {

const mark = document.createElement('mark');
mark.textContent = part;

preview.appendChild(mark);

count++;

} else {

preview.appendChild(document.createTextNode(part));

}

});

matchCount.textContent = `Найдено совпадений: ${count}`;
}

searchInput.addEventListener('input', highlightText);

caseSensitive.addEventListener('change', highlightText);