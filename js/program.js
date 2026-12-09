'use strict';

function createPersonCard(person) {
    const column = document.createElement('div');
    column.className = 'col';
    const card = document.createElement('article');
    card.className = 'card h-100 person-card';
    const image = document.createElement('img');
    image.src = person.photo;
    image.alt = person.name;
    image.className = 'person-photo p-1';
    image.width = 600;
    image.height = 450;

    const body = document.createElement('div');
    body.className = 'card-body';
    const role = document.createElement('p');
    role.className = 'text-body-secondary mb-0';
    role.textContent = person.role;
    const name = document.createElement('h3');
    name.className = 'h6';
    name.textContent = person.name;
    const description = document.createElement('p');
    description.textContent = person.description;
    const email = document.createElement('a');
    email.href = 'mailto:' + person.email;
    email.textContent = person.email;
    const emailParagraph = document.createElement('p');
    emailParagraph.className = 'mb-2';
    emailParagraph.append(email);

    const links = document.createElement('ul');
    links.className = 'person-links';
    for (const item of person.links) {
        const li = document.createElement('li');
        const link = document.createElement('a');
        link.href = item.url;
        link.textContent = item.label;
        if (item.url.startsWith('https://')) {
            link.target = '_blank';
            link.rel = 'noopener noreferrer';
        }
        li.append(link);
        links.append(li);
    }
    body.append(role, name, description, emailParagraph, links);
    card.append(image, body);
    column.append(card);
    return column;
}

async function loadProgram() {
    const status = document.getElementById('program-status');
    try {
        // Данные о программе и всех трёх людях находятся в одном JSON-файле.
        const response = await fetch('./data/program.json', { cache: 'no-store' });
        if (!response.ok) throw new Error('HTTP ' + response.status);
        const data = await response.json();
        document.getElementById('program-title').textContent = data.program.title;
        document.getElementById('program-description').textContent = data.program.description;
        document.getElementById('program-details').textContent = data.program.details;
        document.getElementById('program-url').href = data.program.url;
        document.getElementById('people-list').replaceChildren(...data.people.map(createPersonCard));
        document.getElementById('program-content').hidden = false;
        status.hidden = true;
    } catch (error) {
        console.error('Ошибка загрузки программы:', error);
        status.className = 'alert alert-danger';
        status.textContent = 'Не удалось загрузить информацию о программе. Обновите страницу. При запуске на компьютере откройте сайт через локальный сервер, а не как файл.';
    }
}

loadProgram();
