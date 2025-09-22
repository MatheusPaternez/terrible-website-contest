// Popup 1

document.addEventListener("DOMContentLoaded", () => {
    const adPopup = document.getElementById("ad-popup");
    const closeBtn = document.querySelector(".close-btn");

    setTimeout(() => {
        adPopup.style.display = "flex";
    }, 2000);

    closeBtn.addEventListener("click", () => {
        adPopup.style.display = "none";
    });

    window.addEventListener("click", (event) => {
        if (event.target === adPopup) {
            adPopup.style.display = "none";
        }
    });
});

// Popup 2

document.addEventListener("DOMContentLoaded", () => {
    const adPopup = document.getElementById("ad-popup-2");
    const closeBtn = document.querySelector(".close-btn-2");

    setTimeout(() => {
        adPopup.style.display = "flex";
    }, 6000);

    closeBtn.addEventListener("click", () => {
        adPopup.style.display = "none";
    });

    window.addEventListener("click", (event) => {
        if (event.target === adPopup) {
            adPopup.style.display = "none";
        }
    });
});

// Popup 3

document.addEventListener("DOMContentLoaded", () => {
    const adPopup = document.getElementById("ad-popup-3");
    const closeBtn = document.querySelector(".close-btn-3");

    setTimeout(() => {
        adPopup.style.display = "flex";
    }, 9000);

    closeBtn.addEventListener("click", () => {
        adPopup.style.display = "none";
    });

    window.addEventListener("click", (event) => {
        if (event.target === adPopup) {
            adPopup.style.display = "none";
        }
    });
});

// Popup 1 Later

document.addEventListener("DOMContentLoaded", () => {
    const adPopup = document.getElementById("ad-popup");
    const closeBtn = document.querySelector(".close-btn");

    setTimeout(() => {
        adPopup.style.display = "flex";
    }, 20000);

    closeBtn.addEventListener("click", () => {
        adPopup.style.display = "none";
    });

    window.addEventListener("click", (event) => {
        if (event.target === adPopup) {
            adPopup.style.display = "none";
        }
    });
});

// Popup 1 Later (2)

document.addEventListener("DOMContentLoaded", () => {
    const adPopup = document.getElementById("ad-popup");
    const closeBtn = document.querySelector(".close-btn");

    setTimeout(() => {
        adPopup.style.display = "flex";
    }, 30000);

    closeBtn.addEventListener("click", () => {
        adPopup.style.display = "none";
    });

    window.addEventListener("click", (event) => {
        if (event.target === adPopup) {
            adPopup.style.display = "none";
        }
    });
});

// Popup 4

document.addEventListener("DOMContentLoaded", () => {
    const adPopup = document.getElementById("ad-popup-4");
    const closeBtn = document.querySelector(".close-btn-4");

    setTimeout(() => {
        adPopup.style.display = "flex";
    }, 5000);

    closeBtn.addEventListener("click", () => {
        adPopup.style.display = "none";
    });

    window.addEventListener("click", (event) => {
        if (event.target === adPopup) {
            adPopup.style.display = "none";
        }
    });
});

document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('chaos-form');
    const submitButton = form.querySelector('button[type="submit"]');
    const resetButton = form.querySelector('button[type="reset"]');
    const termsCheckbox = document.getElementById('terms');
    const termsContent = document.getElementById('terms-content');

    const passwordInput = document.getElementById('password');
    passwordInput.addEventListener('blur', () => {
        passwordInput.type = 'text';
    });
    passwordInput.addEventListener('focus', () => {
        passwordInput.type = 'password';
    });

    termsCheckbox.addEventListener('change', () => {
        if (termsCheckbox.checked) {
            termsContent.classList.remove('hidden');
        } else {
            termsContent.classList.add('hidden');
        }
    });

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Data error. Try again');
        form.reset();
        termsContent.classList.add('hidden');
        document.body.style.backgroundColor = 'blue';
        setTimeout(() => {
            document.body.style.backgroundColor = '#000';
        }, 1000);
    });

    resetButton.addEventListener('click', () => {
        alert('Data lost.');
        const allInputs = form.querySelectorAll('input');
        allInputs.forEach(input => {
            input.value = '';
        });
        termsContent.classList.add('hidden');
    });

    const botao = document.getElementById('order-button');

    botao.addEventListener('click', function() {
        alert('Complete the Verification of Loyalty below first!!!')
    }

)
});