const $ = s => document.querySelector(s);

if ($('#countdown')) {
  // Відлік до 21 лютого
  const now = new Date();
  const today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  let target = Date.UTC(now.getFullYear(), 1, 21);
  if (target < today) target = Date.UTC(now.getFullYear() + 1, 1, 21);
  const days = (target - today) / 86400000;
  $('#countdown').textContent = days ? `До свята залишилося днів: ${days}` : 'Сьогодні День рідної мови. Вітаємо!';
}

if ($('#letter')) {
  // Літери
  const letters = ['ї', 'є', 'ґ', 'щ', 'ю', 'я'];
  let li = 0;
  $('#letter').onclick = e => e.target.textContent = letters[++li % letters.length];
}

if ($('.words')) {
  // Картки слів
  [['Плекати', 'дбайливо вирощувати, берегти'],
   ['Обшир', 'широкий простір'],
   ['Зичити', 'бажати комусь чогось'],
   ['Царина', 'галузь, сфера діяльності'],
   ['Кшталт', 'зразок, форма'],
   ['Надвечір’я', 'час перед вечором'],
   ['Леле', 'вигук подиву або жалю'],
   ['Горнятко', 'невелике горня, чашка'],
   ['Осоння', 'місце, освітлене сонцем'],
   ['Майоріти', 'розвіватися, виднітися яскравими барвами'],
   ['Виднокрай', 'лінія горизонту'],
   ['Світанок', 'час, коли розвиднюється'],
   ['Затишок', 'спокій і приємні умови'],
   ['Небокрай', 'край неба біля горизонту'],
   ['Жадати', 'дуже сильно хотіти'],
   ['Відрада', 'радість, утіха']
  ].forEach(([word, meaning]) => {
    const card = document.createElement('button');
    card.className = 'word';
      card.dataset.word = word;
    card.textContent = word;
    card.setAttribute('aria-pressed', false);
    card.onclick = () => {
      const open = card.getAttribute('aria-pressed') !== 'true';
      card.setAttribute('aria-pressed', open);
      card.textContent = open ? meaning : word;
    };
    $('.words').append(card);
  });
}

if ($('#quiz')) {
  // Вікторина: перший варіант у списку правильний
  const quiz = [
    ['У якому році ЮНЕСКО проголосила День рідної мови?', '1999', '1991', '2005'],
    ['Скільки літер в українській абетці?', '33', '32', '34'],
    ['Яку літеру повернули до абетки в 1990 році?', 'Ґ', 'Ї', 'Є'],
    ['Хто написав «Енеїду» живою українською мовою?', 'Іван Котляревський', 'Тарас Шевченко', 'Іван Франко'],
    ['Який роман написав Олесь Гончар?', '«Собор»', '«Місто»', '«Маруся»'],
    ['Як називається знак «’» в українському письмі?', 'Апостроф', 'Кома', 'Дефіс'],
    ['Скільки відмінків в українській мові?', '7', '6', '8'],
    ['Хто упорядкував «Словарь української мови» 1907–1909 років?', 'Борис Грінченко', 'Панас Мирний', 'Леся Українка'],
    ['Яка стаття Конституції визначає державну мову?', '10', '1', '24'],
    ['Хто написав «Лісову пісню»?', 'Леся Українка', 'Ліна Костенко', 'Марко Вовчок']
  ];
  let q = 0, score = 0;

  function showQuestion() {
    const [text, ...options] = quiz[q];
    $('#question').textContent = `${q + 1} з ${quiz.length}. ${text}`;
    $('#answers').replaceChildren();
    $('#next').hidden = true;
    options.map(o => [Math.random(), o]).sort((a, b) => a[0] - b[0]).forEach(([, option]) => {
      const b = document.createElement('button');
      b.className = 'btn';
      b.textContent = option;
      b.onclick = () => {
        const right = option === options[0];
        if (right) score++;
        $('#answers').querySelectorAll('button').forEach(x => {
          x.disabled = true;
          if (x.textContent === options[0]) x.classList.add('ok');
        });
        if (!right) b.classList.add('bad');
        $('#next').textContent = q === quiz.length - 1 ? 'Показати результат' : 'Далі';
        $('#next').hidden = false;
      };
      $('#answers').append(b);
    });
  }

  $('#next').onclick = () => {
    if (q === quiz.length) { q = 0; score = 0; showQuestion(); return; }
    q++;
    if (q < quiz.length) return showQuestion();
    $('#question').textContent = `Правильних відповідей: ${score} з ${quiz.length}`;
    $('#answers').replaceChildren();
    $('#next').textContent = 'Пройти ще раз';
  };
  showQuestion();
}

if ($('#fix')) {
  // Антисуржик
  const fixes = {
    'приймати участь': 'брати участь',
    'на протязі': 'протягом',
    'міроприємстві': 'заході',
    'міроприємство': 'захід',
    'слідуючий': 'наступний',
    'вибачаюсь': 'перепрошую',
    'получається': 'виходить',
    'не дивлячись на': 'незважаючи на',
    'по крайній мірі': 'принаймні',
    'самий кращий': 'найкращий',
    'канєшно': 'звісно',
    'являється': 'є',
    'на рахунок': 'щодо',
    'в кінці кінців': 'зрештою',
    'приймати міри': 'вживати заходів',
    'на сьогоднішній день': 'сьогодні',
    'співпадає': 'збігається',
    'вірніше': 'точніше',
    'зато': 'зате',
    'тоже': 'теж',
    'конєчно': 'звісно'
  };

  $('#fix').onclick = () => {
    let text = $('#text').value;
    const found = [];
    for (const [bad, good] of Object.entries(fixes)) {
      const re = new RegExp(`(?<!\\p{L})${bad}(?!\\p{L})`, 'giu');
      text = text.replace(re, match => {
        found.push(`${bad} → ${good}`);
        return match[0] === match[0].toUpperCase() ? good[0].toUpperCase() + good.slice(1) : good;
      });
    }
    $('#result').textContent = found.length
      ? `${text}\n\nЗамінено:\n${found.join('\n')}`
      : 'Помилок зі списку не знайдено.';
  };
}

// Слово дня та пошук
if ($('#search')) {
  const cards = [...document.querySelectorAll('.word')];
  const day = Math.floor(Date.now() / 86400000);
  $('#daily').textContent = `Слово дня: ${cards[day % cards.length].textContent}`;
  const normalize = t => t.trim().toLowerCase().replace(/['ʼ`]/g, '’');
  $('#search').oninput = e => {
    const value = normalize(e.target.value);
    cards.forEach(c => c.hidden = !normalize(c.dataset.word).includes(value));
  };
}

// Гра «Збери прислів’я»
if ($('#pieces')) {
  const proverbs = [
    'Мова — душа народу',
    'Слово не горобець, вилетить — не спіймаєш',
    'Вік живи — вік учись',
    'Без труда нема плода',
    'Добре слово краще, ніж готові гроші'
  ];
  let n = -1;
  const start = () => {
    const words = proverbs[++n % proverbs.length].split(' ');
    let step = 0;
    $('#built').textContent = '';
    $('#hint').textContent = '';
    $('#pieces').replaceChildren();
    words.map(w => [Math.random(), w]).sort((a, b) => a[0] - b[0]).forEach(([, word]) => {
      const b = document.createElement('button');
      b.className = 'btn';
      b.textContent = word;
      b.onclick = () => {
        if (word !== words[step]) return $('#hint').textContent = 'Це слово поки не підходить.';
        b.hidden = true;
        step++;
        $('#built').textContent = words.slice(0, step).join(' ');
        $('#hint').textContent = step === words.length ? 'Чудово, прислів’я зібрано!' : '';
      };
      $('#pieces').append(b);
    });
  };
  $('#again').onclick = start;
  start();
}
