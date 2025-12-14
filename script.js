// Data Loader - данные для рендеринга карточек

// Данные facilitators
const facilitatorsData = [
    {
        id: 1,
        name: "Amira Sullivan",
        image: "images/Amira-Sullivan.png",
        role: "Creative Strategist & Group Facilitator",
        bio: "With over a decade of guiding creative professionals, Amira brings clarity, structure, and a spark of inspiration to every session.",
        linkedin: "#"
    },
    {
        id: 2,
        name: "Lucas VALERA",
        nameParts: {
            first: "Lucas",
            last: "VALERA",
            specialClass: "valera-clickable"
        },
        image: "images/Lucas-Varela.png",
        gif: "gifs/cat.gif",
        role: "Accountability Coach & Solopreneur",
        bio: "Lucas helps members stay focused and follow through with intention. His calm energy and practical tools make progress feel possible.",
        linkedin: "#",
        isSpecial: true
    },
    {
        id: 3,
        name: "Elena Morozova",
        image: "images/Elena-Morozova.png",
        role: "Mindset Coach & Community Builder",
        bio: "Elena supports members through thoughtful reflection and honest conversation. Her strength lies in helping people see the bigger picture.",
        linkedin: "#"
    },
    {
        id: 4,
        name: "Jason Kim",
        image: "images/Jason-Kim.png",
        role: "Startup Mentor & Strategic Thinker",
        bio: "With a background in tech and coaching, Jason brings sharp insight and a deep belief in peer-led growth. He's known for asking just the right questions.",
        linkedin: "#"
    }
];

// Данные testimonials
const testimonialsData = [
    {
        id: 1,
        text: "I joined on a whim, but it's become a constant in my growth. Everyone brings such honest energy — I leave every session clearer and more focused.",
        author: "Taylor B. / Creative Coach"
    },
    {
        id: 2,
        text: "It's rare to find a space that's this structured and this human. I've made more progress in 3 months than I had in a year alone.",
        author: "Samir R. / Indie Developer"
    },
    {
        id: 3,
        text: "The feedback is gold. Supportive, but not sugarcoated. I always feel seen and challenged in the best way.",
        author: "Renee L. / Marketing Strategist"
    },
    {
        id: 4,
        text: "I used to overthink every move in my business. Now I have a circle that keeps me grounded, focused, and—honestly—excited to show up.",
        author: "Alex M. / Wellness Entrepreneur"
    },
    {
        id: 5,
        text: "This isn't just another online group — it feels like a team. The accountability and support have helped me stay consistent like never before.",
        author: "Jordan K. / Freelance Illustrator"
    }
];

// Данные pricing
const pricingData = [
    {
        id: 1,
        name: "Starter",
        badge: "Perfect for trying things out.",
        price: 49,
        currency: "€",
        period: "/mo",
        features: [
            "2 group sessions/month",
            "Community access",
            "Session summaries",
            "Private messaging"
        ],
        buttonText: "Join Now",
        featured: false
    },
    {
        id: 2,
        name: "Growth",
        badge: "Our most popular membership.",
        price: 89,
        currency: "€",
        period: "/mo",
        features: [
            "Weekly group sessions",
            "Goal-tracking tools",
            "Full community access",
            "Access to recordings",
            "Priority support"
        ],
        buttonText: "Start Growing",
        featured: true
    },
    {
        id: 3,
        name: "Circle+",
        badge: "For full support & 1:1 coaching",
        price: 149,
        currency: "€",
        period: "/mo",
        features: [
            "Everything in Growth",
            "Monthly 1:1 coaching",
            "Personalized session recaps",
            "VIP Q&A calls",
            "Early event access"
        ],
        buttonText: "Join Circle+",
        featured: false
    }
];

// Данные steps
const stepsData = [
    {
        id: 1,
        number: "01",
        title: "Apply Online",
        text: "Tell us about your goals, background, and what kind of support you're seeking.",
        stepClass: "step-1"
    },
    {
        id: 2,
        number: "02",
        title: "Get Matched",
        text: "We carefully place you in a mastermind circle of 5–6 aligned members.",
        stepClass: "step-2"
    },
    {
        id: 3,
        number: "03",
        title: "Join Bi-Weekly Sessions",
        text: "Meet over Zoom for structured, focused conversations led by a trained host.",
        stepClass: "step-3"
    },
    {
        id: 4,
        number: "04",
        title: "Grow With Accountability",
        text: "Set goals, stay on track, and get continuous feedback from your circle.",
        stepClass: "step-4"
    }
];

// Рендеринг карточек facilitators
function renderFacilitators(facilitators) {
    const container = document.querySelector('.facilitators-grid');
    if (!container || !facilitators) return;
    
    container.innerHTML = '';
    
    facilitators.forEach(facilitator => {
        const card = document.createElement('div');
        card.className = 'facilitator-card';
        
        // Специальная обработка для Lucas VALERA
        if (facilitator.isSpecial) {
            card.innerHTML = `
                <div class="facilitator-image-wrapper" id="lucas-image-wrapper">
                    <img src="${facilitator.image}" alt="${facilitator.name}" class="facilitator-image" id="lucas-image" loading="lazy">
                    <img id="lucas-video" class="lucas-video-container" style="display: none;" src="${facilitator.gif}" alt="Кот танец">
                </div>
                <h3 class="facilitator-name">${facilitator.nameParts.first} <span class="${facilitator.nameParts.specialClass}" id="valera-name">${facilitator.nameParts.last}</span></h3>
                <p class="facilitator-role">${facilitator.role}</p>
                <p class="facilitator-bio">${facilitator.bio}</p>
                <div class="facilitators-footer">
                    <img src="images/in.svg" alt="LinkedIn" class="facilitators-logo">
                </div>
            `;
        } else {
            card.innerHTML = `
                <img src="${facilitator.image}" alt="${facilitator.name}" class="facilitator-image" loading="lazy">
                <h3 class="facilitator-name">${facilitator.name}</h3>
                <p class="facilitator-role">${facilitator.role}</p>
                <p class="facilitator-bio">${facilitator.bio}</p>
                <div class="facilitators-footer">
                    <img src="images/in.svg" alt="LinkedIn" class="facilitators-logo">
                </div>
            `;
        }
        
        container.appendChild(card);
    });
}

// Рендеринг карточек testimonials
function renderTestimonials(testimonials) {
    const container = document.querySelector('.testimonials-grid');
    if (!container || !testimonials) return;

    // Сохраняем заголовок
    const header = container.querySelector('.testimonials-header');
    const headerHTML = header ? header.outerHTML : '';
    
    // Очищаем контейнер, но сохраняем заголовок
    container.innerHTML = headerHTML;
    
    // Добавляем пустой div для testimonial-description если он был
    container.innerHTML += '<div class="testimonial-description"></div>';
    
    testimonials.forEach(testimonial => {
        const card = document.createElement('div');
        card.className = 'testimonial-card fade-in-up';
        card.innerHTML = `
            <p class="testimonial-text">"${testimonial.text}"</p>
            <p class="testimonial-author">— ${testimonial.author}</p>
        `;
        container.appendChild(card);
    });
}

// Рендеринг карточек pricing
function renderPricing(pricing) {
    const container = document.querySelector('.pricing-cards');
    if (!container || !pricing) return;

    container.innerHTML = '';
    
    pricing.forEach(plan => {
        const card = document.createElement('div');
        card.className = `pricing-card ${plan.featured ? 'pricing-card-featured' : ''} fade-in-up`;
        
        const featuresList = plan.features.map(feature => `<li>${feature}</li>`).join('');
        
        card.innerHTML = `
            <h3 class="pricing-name">${plan.name}</h3>
            <p class="pricing-badge">${plan.badge}</p>
            <div class="pricing-price">
                <span class="price-amount">${plan.currency}${plan.price}</span>
                <span class="price-period">${plan.period}</span>
            </div>
            <ul class="pricing-features">
                ${featuresList}
            </ul>
            <button class="btn btn-primary">${plan.buttonText}</button>
        `;
        
        container.appendChild(card);
    });
}

// Рендеринг карточек steps
function renderSteps(steps) {
    // Шаги 1 и 2 идут в steps-top
    const topContainer = document.querySelector('.steps-top');
    // Шаги 3 и 4 идут в steps-bottom
    const bottomContainer = document.querySelector('.steps-bottom');
    
    if (!topContainer || !bottomContainer || !steps) return;

    topContainer.innerHTML = '';
    bottomContainer.innerHTML = '';
    
    steps.forEach((step, index) => {
        const card = document.createElement('div');
        card.className = `step-card ${step.stepClass} fade-in-up`;
        card.innerHTML = `
            <div class="step-card-header">
                <div class="step-number">${step.number}</div>
                <h3 class="step-title">${step.title}</h3>
            </div>
            <p class="step-text">${step.text}</p>
        `;
        
        // Первые два шага в top, остальные в bottom
        if (index < 2) {
            topContainer.appendChild(card);
        } else {
            bottomContainer.appendChild(card);
        }
    });
}

// Инициализация рендеринга данных
function initDataLoader() {
    // Рендерим данные
    renderFacilitators(facilitatorsData);
    renderTestimonials(testimonialsData);
    renderPricing(pricingData);
    renderSteps(stepsData);
    
    // Вызываем событие после загрузки данных
    window.dispatchEvent(new CustomEvent('dataLoaded'));
}

// Анимация вращения логотипа при клике
document.addEventListener('DOMContentLoaded', function() {
    // Загружаем данные из JSON файлов
    initDataLoader();
    const logo = document.querySelector('.logo');
    const spinAudio = new Audio('audio/spinME.mp3');
    const rotationGif = document.getElementById('rotation-gif');
    spinAudio.loop = true;
    
    if (logo) {
        logo.addEventListener('click', function() {
            // Переключаем класс для анимации
            const isRotating = this.classList.toggle('rotate');
            
            // Управление аудио и гифкой
            if (isRotating) {
                spinAudio.play().catch(error => {
                    console.log('Ошибка воспроизведения аудио:', error);
                });
                // Показываем гифку
                if (rotationGif) {
                    rotationGif.style.display = 'block';
                }
            } else {
                spinAudio.pause();
                spinAudio.currentTime = 0; // Сбрасываем на начало при остановке
                // Скрываем гифку
                if (rotationGif) {
                    rotationGif.style.display = 'none';
                }
            }
        });
    }

    // Радужная анимация для кнопки Log in (автоматически при загрузке)
    const loginBtn = document.querySelector('.login-btn');
    
    if (loginBtn) {
        // Автоматически запускаем радужную анимацию при загрузке страницы
        loginBtn.classList.add('rainbow');
    }

    // Падающие ёлки при клике на кнопку Apply Now
    const applyNowBtn = document.getElementById('apply-now-btn');
    
    if (applyNowBtn) {
        applyNowBtn.addEventListener('click', function() {
            createFallingTree('left');
            createFallingTree('right');
        });
    }

    // Воспроизведение музыки и показ видео при клике на VALERA
    function initValeraHandler() {
        const valeraName = document.getElementById('valera-name');
        const lucasImageWrapper = document.getElementById('lucas-image-wrapper');
        const lucasImage = document.getElementById('lucas-image');
        const lucasVideo = document.getElementById('lucas-video');
        const valeraAudio = new Audio('audio/Valera.mp3');
        let isValeraActive = false;

        if (valeraName) {
            valeraName.addEventListener('click', function() {
                if (!isValeraActive) {
                    // Воспроизводим музыку
                    valeraAudio.play().catch(error => {
                        console.log('Ошибка воспроизведения аудио:', error);
                    });
                    
                    // Показываем GIF вместо изображения и запускаем вращение
                    if (lucasImage && lucasVideo) {
                        lucasImage.style.display = 'none';
                        lucasVideo.style.display = 'block';
                        lucasVideo.classList.add('rotating');
                    }
                    
                    isValeraActive = true;
                } else {
                    // Останавливаем музыку
                    valeraAudio.pause();
                    valeraAudio.currentTime = 0;
                    
                    // Возвращаем изображение, скрываем GIF и останавливаем вращение
                    if (lucasImage && lucasVideo) {
                        lucasVideo.classList.remove('rotating');
                        lucasVideo.style.display = 'none';
                        lucasImage.style.display = 'block';
                    }
                    
                    isValeraActive = false;
                }
            });
        }

        // Также можно кликнуть на изображение Lucas для той же функции
        if (lucasImageWrapper) {
            lucasImageWrapper.addEventListener('click', function() {
                if (valeraName) {
                    valeraName.click();
                }
            });
        }
    }

    // Инициализируем обработчик VALERA после загрузки данных
    function setupValeraAfterLoad() {
        initValeraHandler();
    }
    
    // Инициализируем после загрузки данных
    window.addEventListener('dataLoaded', setupValeraAfterLoad);
    
    // Также инициализируем после загрузки DOM (на случай если данные уже загружены)
    setTimeout(initValeraHandler, 500);

    function createFallingTree(side) {
        const tree = document.createElement('div');
        tree.className = 'falling-tree';
        tree.style.position = 'fixed';
        tree.style.width = '100px';
        tree.style.height = '100px';
        tree.style.backgroundImage = 'url(images/ChristmasTREE.png)';
        tree.style.backgroundSize = 'contain';
        tree.style.backgroundRepeat = 'no-repeat';
        tree.style.backgroundPosition = 'center';
        tree.style.pointerEvents = 'none';
        tree.style.zIndex = '9999';
        
        // Позиция слева или справа
        if (side === 'left') {
            tree.style.left = '10%';
        } else {
            tree.style.right = '10%';
        }
        
        // Случайная начальная позиция сверху
        tree.style.top = '-100px';
        
        // Случайная горизонтальная вариация
        const horizontalOffset = (Math.random() - 0.5) * 100;
        if (side === 'left') {
            tree.style.left = `calc(10% + ${horizontalOffset}px)`;
        } else {
            tree.style.right = `calc(10% + ${horizontalOffset}px)`;
        }
        
        document.body.appendChild(tree);
        
        // Анимация падения
        const fallDuration = 2000 + Math.random() * 1000; // 2-3 секунды
        const rotation = Math.random() * 360; // Случайный поворот
        
        tree.style.animation = `fallDown ${fallDuration}ms linear forwards`;
        tree.style.transform = `rotate(${rotation}deg)`;
        
        // Удаляем элемент после падения
        setTimeout(() => {
            tree.remove();
        }, fallDuration);
    }

    // Lazy loading для изображений
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    if (img.dataset.src) {
                        img.src = img.dataset.src;
                        img.removeAttribute('data-src');
                    }
                    img.classList.add('loaded');
                    observer.unobserve(img);
                }
            });
        }, {
            rootMargin: '50px'
        });

        // Наблюдаем за всеми изображениями с data-src
        document.querySelectorAll('img[data-src]').forEach(img => {
            imageObserver.observe(img);
        });
    }

    // Отключаем автоматическое восстановление позиции скролла браузером
    if ('scrollRestoration' in history) {
        history.scrollRestoration = 'manual';
    }
    
    // Автоматическая прокрутка в начало при обновлении страницы
    window.scrollTo(0, 0);
    
    // Прокрутка в начало при загрузке страницы
    window.addEventListener('load', function() {
        window.scrollTo({ top: 0, behavior: 'auto' });
    });
    
    // Плавная прокрутка для якорных ссылок
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#' || href === '') {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
                return;
            }
            
            const targetId = href.substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                e.preventDefault();
                const offset = 100; // Отступ сверху для навигации
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - offset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Анимация счетчика для секции с цифрами
    const numberItems = document.querySelectorAll('.number-item');
    
    if (numberItems.length > 0 && 'IntersectionObserver' in window) {
        const numberObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
                    entry.target.classList.add('animated');
                    animateNumber(entry.target);
                }
            });
        }, {
            threshold: 0.5
        });

        numberItems.forEach(item => {
            numberObserver.observe(item);
        });
    }

    function animateNumber(item) {
        const numberElement = item.querySelector('.number-value');
        if (!numberElement) return;

        const originalText = numberElement.textContent;
        // Извлекаем число, учитывая запятые
        const numberMatch = originalText.match(/([\d,]+)/);
        
        if (numberMatch) {
            const numberString = numberMatch[1].replace(/,/g, '');
            const targetNumber = parseInt(numberString);
            const hasPlus = originalText.includes('+');
            const hasPercent = originalText.includes('%');
            const hasComma = originalText.includes(',');
            const duration = 2000; // 2 секунды
            const steps = 60;
            const increment = targetNumber / steps;
            let current = 0;
            let step = 0;

            const timer = setInterval(() => {
                step++;
                current = Math.min(increment * step, targetNumber);
                
                let displayValue = Math.floor(current);
                let displayText = displayValue.toString();
                
                // Добавляем запятую для больших чисел
                if (hasComma && displayValue >= 1000) {
                    displayText = displayValue.toLocaleString();
                }
                
                if (hasPlus) {
                    numberElement.textContent = displayText + '+';
                } else if (hasPercent) {
                    numberElement.textContent = displayText + '%';
                } else {
                    numberElement.textContent = displayText;
                }

                if (step >= steps) {
                    clearInterval(timer);
                    numberElement.textContent = originalText; // Устанавливаем финальное значение
                }
            }, duration / steps);
        }
    }

    // Анимация появления контента при прокрутке
    if ('IntersectionObserver' in window) {
        const fadeObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        entry.target.classList.add('visible');
                    }, index * 50); // Небольшая задержка для каждого элемента
                    fadeObserver.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        // Элементы для анимации появления
        const elementsToAnimate = document.querySelectorAll(`
            .about, .about .section-label, .about .section-title, .about-content,
            .how-it-works, .how-it-works .section-label, .how-it-works .section-title,
            .step-card, .whats-included, .how-it-works-image,
            .who-its-for, .who-its-for .section-label, .who-its-for .section-title, .who-card,
            .testimonials, .testimonials .section-label, .testimonials .section-title, .testimonial-card,
            .facilitators, .facilitators .section-label, .facilitators .section-title, .facilitator-card,
            .pricing, .pricing .section-label, .pricing .section-title, .pricing-card,
            .faq, .faq .section-title, .faq-item
        `);

        elementsToAnimate.forEach((el, index) => {
            if (el && !el.classList.contains('hero-title') && !el.classList.contains('hero-description') && !el.classList.contains('hero-rating')) {
                el.classList.add('fade-in-up');
                fadeObserver.observe(el);
            }
        });

        // Анимация элементов футера с задержками
        const footerLogo = document.querySelector('.footer-logo');
        const footerLinks = document.querySelectorAll('.footer-column a');
        const footerSocial = document.querySelectorAll('.footer-social-link');
        const footerCopyright = document.querySelector('.footer-copyright');
        const footerCta = document.querySelector('.footer-cta');

        const footerObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    if (footerLogo) footerLogo.classList.add('visible');
                    
                    footerLinks.forEach((link, index) => {
                        setTimeout(() => {
                            link.classList.add('visible');
                        }, 100 + index * 50);
                    });

                    footerSocial.forEach((link, index) => {
                        setTimeout(() => {
                            link.classList.add('visible');
                        }, 200 + index * 50);
                    });

                    if (footerCopyright) {
                        setTimeout(() => {
                            footerCopyright.classList.add('visible');
                        }, 400);
                    }

                    if (footerCta) {
                        setTimeout(() => {
                            footerCta.classList.add('visible');
                        }, 300);
                    }

                    footerObserver.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1
        });

        const footer = document.querySelector('.footer');
        if (footer) {
            footerObserver.observe(footer);
        }
    }
});
