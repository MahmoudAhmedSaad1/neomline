
const header = document.getElementById('header');
const readMoreBtns = document.querySelectorAll('.read-more-btn');
const lists = document.querySelectorAll('.read-more-content');
const indicators = document.querySelectorAll('.indicator');
const slides = document.querySelectorAll('.slide-item');
let currentIndex = 0;
let interval;


if (window.location.pathname.endsWith("index.html") || window.location.pathname === "/") {
    window.addEventListener('scroll', () => {
        const firstPageHeight = 50;
        const scrollY = window.scrollY;

        if (scrollY > firstPageHeight) {
            header.classList.add("background", "shadow-lg");
            header.classList.remove("bg-transparent", "shadow-none");
        } else {
            header.classList.remove("background", "shadow-lg");
            header.classList.add("bg-transparent", "shadow-none");
        }
    });
}

window.addEventListener("DOMContentLoaded", () => {
    const h1 = document.querySelector(".title");
    const p = document.getElementById("intro");

    const h1Text = "Unlock Your Potential with Neom Line Trading";
    const pText = "Neom Line – Your path to smarter trading. Advanced tools, expert insights, and a seamless experience to help you maximize your market potential. Join now and trade with confidence.";

    // توليد كلمات العنوان (h1)
    h1Text.split(" ").forEach((word, i) => {
        const span = document.createElement("span");
        span.textContent = word + " "; // نضيف مسافة بعد كل كلمة
        span.classList.add("word");
        span.style.animationDelay = `${i * 0.4}s`; // تأخير لكل كلمة في العنوان
        h1.appendChild(span);
    });

    // حساب مدة انتهاء العنوان
    const h1Delay = h1Text.split(" ").length * 0.4 * 1000;

    // بعد انتهاء h1 نعرض p ونبدأ تأثير الحركة من الشمال + opacity
    setTimeout(() => {
        p.textContent = pText;
        p.classList.add("visible"); // نضيف الكلاس اللي بيعمل الحركة
    }, h1Delay);
});


for (let i = 0; i < readMoreBtns.length; i++) {
    readMoreBtns[i].addEventListener('click', function () {
        // نجيب أقرب .read-more-content داخل نفس القسم
        const list = this.closest('div').querySelector('.read-more-content');

        if (list.classList.contains('d-none')) {
            list.classList.remove('d-none');
            list.classList.add('d-inline-block');
            this.innerHTML = 'Read less <i class="fa-solid fa-angle-up"></i>';
        } else {
            list.classList.add('d-none');
            list.classList.remove('d-inline-block');
            this.innerHTML = 'Read more <i class="fa-solid fa-angle-down"></i>';
        }
    });
}


document.addEventListener('DOMContentLoaded', function () {
    const slides = document.querySelectorAll('.slide-item');
    let currentIndex = 0;
    let interval;

    function showSlide(index) {
        slides.forEach((slide, i) => {
            slide.classList.remove('active');
        });
        slides[index].classList.add('active');
    }

    function autoSlide() {
        currentIndex = (currentIndex + 1) % slides.length;
        showSlide(currentIndex);
    }

    function resetAutoSlide() {
        clearInterval(interval);
        interval = setInterval(autoSlide, 8000);
    }

    // ابدأ العرض الأول
    showSlide(currentIndex);
    interval = setInterval(autoSlide, 8000);
});


document.addEventListener('DOMContentLoaded', function () {
    // Add click event to pricing cards
    const cards = document.querySelectorAll('.pricing-card');
    cards.forEach(card => {
        card.addEventListener('click', function () {
            cards.forEach(c => c.classList.remove('ring-2', 'ring-emerald-400'));
            this.classList.add('ring-2', 'ring-emerald-400');
        });
    });

    // Enhanced hover effects
    const buttons = document.querySelectorAll('button');
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function () {
            const sweep = this.querySelector('.sweep-effect');
            sweep.style.transition = 'left 0.7s ease';
            sweep.style.left = '100%';

            // Reset after animation completes
            setTimeout(() => {
                sweep.style.transition = 'none';
                sweep.style.left = '-100%';
            }, 700);
        });
    });
});

AOS.init({
    once: false // ❗️ دي بتخلي الأنيميشن تتكرر مع كل scroll
});