'use strict';

const form = document.getElementById('course-form');


for (const input of form.querySelectorAll('input[type="text"]')) {
    const validate = () => {
        input.setCustomValidity(input.value.trim() ? '' : 'Заполните поле: одних пробелов недостаточно.');
    };
    input.addEventListener('input', validate);
    validate();
}


form.addEventListener('submit', () => {
    for (const input of form.querySelectorAll('input[type="text"]')) {
        input.value = input.value.trim();
    }
});
