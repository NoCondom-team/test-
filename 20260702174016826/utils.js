document.addEventListener('DOMContentLoaded', function () {
    var yearEls = document.querySelectorAll('.ryear');
    for (var i = 0; i < yearEls.length; i++) {
        yearEls[i].textContent = new Date().getFullYear();
    }

    var form = document.getElementById('feedback');
    if (!form) return;

    form.addEventListener('submit', function (e) {
        var nameInput = form.querySelector('[name="name"]');
        var phoneInput = form.querySelector('[name="phone"]');
        var valid = true;

        if (nameInput) {
            var nameErr = form.querySelector('.errContainer.name');
            if (!nameInput.value.trim()) {
                if (nameErr) nameErr.textContent = 'يرجى إدخال الاسم';
                valid = false;
            } else if (nameErr) {
                nameErr.textContent = '';
            }
        }

        if (phoneInput) {
            var phoneErr = form.querySelector('.errContainer.phone');
            if (!phoneInput.value.trim()) {
                if (phoneErr) phoneErr.textContent = 'يرجى إدخال رقم الهاتف';
                valid = false;
            } else if (phoneErr) {
                phoneErr.textContent = '';
            }
        }

        if (!valid) {
            e.preventDefault();
        }
    });
});
