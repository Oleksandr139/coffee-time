alert('JS подключен!');
document.addEventListener('DOMContentLoaded', function () {

    const orderBtn = document.getElementById('orderBtn');
    const message = document.getElementById('message');
    const coffees = document.querySelectorAll('.coffee');

    let count = 0;
    let selectedCoffee = '';

    coffees.forEach(function (coffee) {

        coffee.addEventListener('click', function () {

            selectedCoffee = coffee.textContent
            message.textContent = 'Вибрано: ' + selectedCoffee;

        });

    });

    orderBtn.addEventListener('click', function () {

        if (selectedCoffee === '') {
            message.textContent = 'Спочатку виберіть каву ☕';
        } else {
            count = count + 1;
            message.textContent =
                'Замовлення №' + count + ': ' + selectedCoffee + ' ☕';
        }

    });

});
