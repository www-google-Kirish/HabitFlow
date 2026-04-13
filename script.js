let colors = ['var(--a1)', 'var(--a2)', 'var(--a3)', 'var(--a4)', 'var(--a5)'];
function update() {
    let cards = document.querySelectorAll('#habitsList .hcard');
    let arr = [];

    cards.forEach(function (card) {
        let checkbox = card.querySelector('input[type="checkbox"]');
        let nameEl = card.querySelector('.hname');
        arr.push({ name: nameEl.textContent, checked: checkbox.checked });
    });

    let done = 0;
    for (let i = 0; i < arr.length; i++) {
        if (arr[i].checked) done++;
    }

    let percent = 0;
    if (arr.length) percent = Math.round((done / arr.length) * 100);

    let best = 0;
    let temp = 0;
    for (let i = 0; i < arr.length; i++) {
        if (arr[i].checked) {
            temp++;
            if (temp > best) best = temp;
        } else {
            temp = 0;
        }
    }

    document.getElementById('listMeta').textContent = arr.length + ' привычек на сегодня';
    updateStats(arr, { done, percent, best });
    updateRing(percent, done, arr.length - done, arr.length);
    updateBars(arr);
    updateMiniList(arr);
    updateStreakList(arr);
}

function updateStats(arr, data) {
    if (!arr.length) {
        statTotal.textContent = '0';
        statPercent.textContent = '0%';
        statBest.textContent = '0';
        return  ;
    }
    statTotal.textContent = arr.length;
    statPercent.textContent = data.percent + '%';
    statBest.textContent = data.best;
}

function updateRing(percent, done, left, total) {
    let circumference = 408;
    ringProg.style.strokeDashoffset = circumference - (circumference * percent / 100);
    ringPct.textContent = percent + '%';
    legDone.textContent = done;
    legLeft.textContent = left;
    legTotal.textContent = total;
}

function updateBars(arr) {
    let barList = document.getElementById('barList');
    barList.innerHTML = '';

    if (!arr.length) {
        
        barList.innerHTML = '<div class="empty-state"><div class="empty-icon">📊</div>Нет привычек</div>';
        return;
    }

    for (let i = 0; i < arr.length; i++) {
        let habit = arr[i];
        let color = colors[i % colors.length];
        let width = '0%';
        let pct = '0%';

        if (habit.checked) {
            width = '100%';
            pct = '100%';
        }

        let row = document.createElement('div');
        row.className = 'bar-row';
        row.innerHTML =
            '<div class="bar-day">' + habit.name + '</div>' +
            '<div class="bar-track"><div class="bar-fill" style="width:' + width + '; --bc:' + color + ';"></div></div>' +
            '<div class="bar-pct">' + pct + '</div>';
        barList.appendChild(row);
    }
}

function updateMiniList(arr) {
    let miniList = document.getElementById('miniList');
    miniList.innerHTML = '';

    if (!arr.length) {
        miniList.innerHTML = '<div style="color:var(--muted);font-size:.85rem;">Нет привычек</div>';
        return;
    }

    for (let i = 0; i < arr.length; i++) {
        let habit = arr[i];
        let val = '⬜';
        if (habit.checked) val = '✅';

        let item = document.createElement('div');
        item.className = 'mini-item';
        item.innerHTML =
            '<span class="mini-name">' + habit.name + '</span>' +
            '<span class="mini-val">' + val + '</span>';
        miniList.appendChild(item);
    }
}

function updateStreakList(arr) {
    let streakList = document.getElementById('streakList');
    streakList.innerHTML = '';

    if (!arr.length) {
        streakList.innerHTML = '<div style="color:var(--muted);font-size:.85rem;">Нет привычек</div>';
        return;
    }

    for (let i = 0; i < arr.length; i++) {
        let habit = arr[i];
        let color = colors[i % colors.length];
        let width = '0%';
        let streak = 0;

        if (habit.checked) {
            width = '100%';
            streak = 1;
        }

        let row = document.createElement('div');
        row.className = 'streak-row';
        row.innerHTML =
            '<span class="mini-name" style="width:130px;flex-shrink:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">' + habit.name + '</span>' +
            '<div class="streak-bar-wrap"><div class="streak-bar" style="width:' + width + '; --sc:' + color + ';"></div></div>' +
            '<span class="streak-num">' + streak + '</span>';
        streakList.appendChild(row);
    }
}

function addHabit() {
    let input = document.getElementById('newHabitInput');
    let name = input.value.trim();

    let list = document.getElementById('habitsList');
    let card = document.createElement('div');
    card.className = 'hcard fade-up';
    card.innerHTML =
        '<label class="chk"><input type="checkbox" /><span class="chk-mark">✓</span></label>' +
        '<div class="hinfo"><div class="hname">' + name + '</div><div class="hstreak">🔥 0 дней подряд</div></div>' +
        '<button class="btn-del">✕ Удалить</button>';

    card.querySelector('input[type="checkbox"]').addEventListener('change', update);
    card.querySelector('.btn-del').addEventListener('click', function () {
        card.classList.add('removing');
        setTimeout(function () { card.remove(); update(); }, 300);
    });

    list.appendChild(card);
    input.value = '';
    update();
}

btnAdd.addEventListener('click', addHabit);

newHabitInput.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') addHabit();
});

document.querySelectorAll('#habitsList .hcard input[type="checkbox"]').forEach(function (cb) {
    cb.addEventListener('change', update);
});

document.querySelectorAll('#habitsList .hcard .btn-del').forEach(function (btn) {
    btn.addEventListener('click', function () {
        let card = btn.closest('.hcard');
        card.classList.add('removing');
        setTimeout(function () { card.remove(); update(); }, 300);
    });
});

document.querySelectorAll('a[href="#profile"]').forEach(function (link) {
    link.addEventListener('click', function () {
        document.querySelectorAll('.page').forEach(function (p) { p.style.display = 'none'; });
        document.getElementById('profile').style.display = 'block';
    });
});

const goalMap = {
    health: 'Здоровье и фитнес',
    mindset: 'Мышление и фокус',
    learning: 'Обучение и рост',
    productivity: 'Продуктивность',
    other: 'Другое'
};

function loadProfile() {
    let nick = localStorage.getItem('username');
    if (!nick) nick = 'Пользователь';

    let rawGoal = localStorage.getItem('usergoal');
    if (!rawGoal) rawGoal = '';

    let goal = goalMap[rawGoal];
    if (!goal) goal = rawGoal;
    if (!goal) goal = 'Цель не указана';

    document.getElementById('profAvatar').textContent = nick[0].toUpperCase();
    document.getElementById('profName').textContent = nick;
    document.getElementById('profGoalBadge').textContent = goal;
    document.getElementById('inputNick').placeholder = nick;

    let sel = document.getElementById('selectGoal');
    for (let i = 0; i < sel.options.length; i++) {
        if (sel.options[i].value === goal) {
            sel.selectedIndex = i;
            break;
        }
    }
}

function saveNick() {
    let input = document.getElementById('inputNick');
    let msg = document.getElementById('msgNick');
    let val = input.value.trim();

    if (!val) {
        showMsg(msg, 'Введи никнейм', 'err');
        return;
    }

    localStorage.setItem('username', val);
    document.getElementById('profName').textContent = val;
    document.getElementById('profAvatar').textContent = val[0].toUpperCase();
    input.value = '';
    input.placeholder = val;
    showMsg(msg, '✓ Никнейм обновлён', 'ok');
}

function saveGoal() {
    let sel = document.getElementById('selectGoal');
    let msg = document.getElementById('msgGoal');
    let val = sel.value;

    if (!val) {
        showMsg(msg, 'Выбери цель', 'err');
        return;
    }

    localStorage.setItem('usergoal', val);
    document.getElementById('profGoalBadge').textContent = val;
    showMsg(msg, '✓ Цель обновлена', 'ok');
}

function savePassword() {
    let oldInput = document.getElementById('inputOldPass');
    let newInput = document.getElementById('inputNewPass');
    let msg = document.getElementById('msgPass');
    let oldVal = oldInput.value;
    let newVal = newInput.value.trim();
    let stored = localStorage.getItem('userpassword');
    if (!stored) stored = '';

    if (!oldVal) {
        showMsg(msg, 'Введи старый пароль', 'err');
        return;
    }
    if (oldVal !== stored) {
        showMsg(msg, '✗ Старый пароль неверный', 'err');
        oldInput.value = '';
        return;
    }
    if (newVal.length < 8) {
        showMsg(msg, 'Новый пароль — минимум 8 символов', 'err');
        return;
    }
    if (newVal === stored) {
        showMsg(msg, 'Новый пароль совпадает со старым', 'err');
        return;
    }

    localStorage.setItem('userpassword', newVal);
    oldInput.value = '';
    newInput.value = '';
    showMsg(msg, '✓ Пароль успешно изменён', 'ok');
}

function showMsg(el, text, type) {
    el.textContent = text;
    el.className = 'prof-msg ' + type;
    clearTimeout(el._timer);
    el._timer = setTimeout(function () {
        el.textContent = '';
        el.className = 'prof-msg';
    }, 3000);
}

loadProfile();
update();