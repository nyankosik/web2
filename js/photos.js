'use strict';


function createPhotoCard(photo) {
    const column = document.createElement('div');
    column.className = 'col';

    const card = document.createElement('article');
    card.className = 'card h-100 photo-card';
    const image = document.createElement('img');
    image.src = photo.image;
    image.alt = photo.alt;
    image.className = 'card-img-top';
    image.width = 1000;
    image.height = 750;
    image.loading = 'lazy';

    const body = document.createElement('div');
    body.className = 'card-body d-flex flex-column';
    const title = document.createElement('h2');
    title.className = 'h6 card-title';
    title.textContent = photo.title;
    const description = document.createElement('p');
    description.className = 'card-text';
    description.textContent = photo.description;


    const ratingField = document.createElement('div');
    ratingField.className = 'mt-auto';
    const ratingLabel = document.createElement('label');
    ratingLabel.className = 'form-label';
    ratingLabel.htmlFor = 'rating-' + photo.id;
    ratingLabel.textContent = 'Ваша оценка (0-10)';
    const photoName = document.createElement('span');
    photoName.className = 'visually-hidden';
    photoName.textContent = ': ' + photo.title;
    ratingLabel.append(photoName);
    const ratingInput = document.createElement('input');
    ratingInput.className = 'form-control w-25';
    ratingInput.type = 'number';
    ratingInput.id = 'rating-' + photo.id;
    ratingInput.name = 'rating_' + photo.id;
    ratingInput.value = '0';
    ratingInput.min = '0';
    ratingInput.max = '10';
    ratingInput.step = '1';
    ratingInput.required = true;
    ratingField.append(ratingLabel, ratingInput);

    body.append(title, description, ratingField);
    card.append(image, body);
    column.append(card);
    return column;
}

async function loadPhotos() {
    const status = document.getElementById('gallery-status');
    const gallery = document.getElementById('gallery');
    try {
        // 1. Запрос файла относительно photos.html (работает и на GitHub Pages).
        const response = await fetch('./data/photos.json', { cache: 'no-store' });
        if (!response.ok) throw new Error('HTTP ' + response.status);
        // 2. Преобразование ответа в массив объектов JavaScript.
        const photos = await response.json();
        if (!Array.isArray(photos) || photos.length === 0) {
            throw new Error('В файле нет фотографий');
        }

        gallery.replaceChildren(...photos.map(createPhotoCard));
        document.getElementById('submit-ratings').disabled = false;
        status.hidden = true;
    } catch (error) {
        console.error('Ошибка загрузки галереи:', error);
        status.className = 'alert alert-danger';
        status.textContent = 'Не удалось загрузить фотографии. Обновите страницу. При запуске на компьютере откройте сайт через локальный сервер, а не как файл.';
    }
}

loadPhotos();
