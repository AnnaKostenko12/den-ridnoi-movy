/** @jest-environment jsdom */
const fs = require('fs');
const code = fs.readFileSync(__dirname + '/script.js', 'utf8');
function load(page) {
  document.documentElement.innerHTML = fs.readFileSync(`${__dirname}/${page}`, 'utf8').replace(/<script.*<\/script>/, '');
  new Function(code)();
}
const $ = s => document.querySelector(s);
afterEach(() => jest.useRealTimers());

test('відлік показує 1 день 20 лютого', () => {
  jest.useFakeTimers().setSystemTime(new Date(2027, 1, 20, 12));
  load('index.html');
  expect($('#countdown').textContent).toMatch(/: 1$/);
});
test('21 лютого виводиться привітання', () => {
  jest.useFakeTimers().setSystemTime(new Date(2027, 1, 21, 12));
  load('index.html');
  expect($('#countdown').textContent).toMatch('Вітаємо');
});
test('літера змінюється після натискання', () => {
  load('index.html'); $('#letter').click();
  expect($('#letter').textContent).toBe('є');
});
test('картка відкриває значення', () => {
  load('words.html'); $('.word').click();
  expect($('.word').textContent).toMatch('вирощувати');
});
const search = v => { $('#search').value = v; $('#search').oninput({ target: $('#search') }); return [...document.querySelectorAll('.word')].filter(c => !c.hidden).length; };
test('пошук знаходить слово', () => { load('words.html'); expect(search('обшир')).toBe(1); });
test('пошук знаходить слово з прямим апострофом', () => { load('words.html'); expect(search("надвечір'я")).toBe(1); });
test('пошук знаходить відкриту картку за словом', () => { load('words.html'); $('.word').click(); expect(search('плекати')).toBe(1); });
test('вікторина: 10 правильних відповідей', () => {
  load('quiz.html');
  const right = ['1999','33','Ґ','Іван Котляревський','«Собор»','Апостроф','7','Борис Грінченко','10','Леся Українка'];
  right.forEach(a => { [...document.querySelectorAll('#answers button')].find(b => b.textContent === a).click(); $('#next').click(); });
  expect($('#question').textContent).toMatch('10 з 10');
});
const fix = v => { load('check.html'); $('#text').value = v; $('#fix').click(); return $('#result').textContent; };
test('антисуржик замінює вислів', () => expect(fix('Приймати участь')).toMatch('Брати участь'));
test('антисуржик не змінює правильний текст', () => expect(fix('Доброго ранку')).toMatch('не знайдено'));
test('гра: правильний порядок слів', () => {
  load('game.html');
  'Мова — душа народу'.split(' ').forEach(w => [...document.querySelectorAll('#pieces button')].find(b => b.textContent === w && !b.hidden).click());
  expect($('#hint').textContent).toMatch('зібрано');
});
