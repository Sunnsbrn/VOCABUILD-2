/* --- HEADER SCROLL LOGIC --- */
window.addEventListener('scroll', () => {
    const header = document.getElementById('header');
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
    updateActiveNavLink();
});

/* --- MOBILE HAMBURGER MENU --- */
const menuToggle = document.getElementById('menu-toggle');
const navMenu = document.getElementById('nav-menu');

menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    const icon = menuToggle.querySelector('i');
    icon.classList.toggle('fa-bars');
    icon.classList.toggle('fa-xmark');
});

document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        const icon = menuToggle.querySelector('i');
        icon.classList.add('fa-bars');
        icon.classList.remove('fa-xmark');
    });
});

/* --- TRACKING LINKS ACTIVE STATUS --- */
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-link');

function updateActiveNavLink() {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (window.scrollY >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').includes(current)) {
            link.classList.add('active');
        }
    });
}

/* --- MIKA SHEET STEP ACCELERATOR SIMULATOR --- */
const stepData = [
    { tag: "Step 1", title: "Place Sheet", desc: "Position the Red Mika Sheet structural overlay securely flush over the primary translation data columns." },
    { tag: "Step 2", title: "Read Target", desc: "Isolate the target English phrase item. The cognitive focus frame optimizes sensory alignment pathways cleanly." },
    { tag: "Step 3", title: "Guess Meaning", desc: "Attempt memory extraction parsing. Force synaptic recall generation processing loop chains dynamically." },
    { tag: "Step 4", title: "Slide Down", desc: "Move the filter layer mask down instantly to display the correct answer metrics beneath." },
    { tag: "Step 5", title: "Review Loop", desc: "Re-cover items with low scoring certainty. Build fast loop interval iterations to solidify storage." }
];

function goToMikaStep(stepNum) {
    const nodes = document.querySelectorAll('.step-node');
    nodes.forEach((node, idx) => {
        if (idx < stepNum) node.classList.add('active');
        else node.classList.remove('active');
    });

    document.getElementById('progress-line').style.width = `${((stepNum - 1) / 4) * 100}%`;
    
    const data = stepData[stepNum - 1];
    document.getElementById('step-tag').innerText = data.tag;
    document.getElementById('step-title').innerText = data.title;
    document.getElementById('step-desc').innerText = data.desc;

    document.getElementById('mika-visualizer').className = `mika-visualizer step-${stepNum}`;
}

/* --- BOOK SHOWCASE CAROUSEL ENGINE --- */
const slider = document.getElementById('preview-slider');
const slides = document.querySelectorAll('.slide');
const dotsContainer = document.getElementById('slider-dots');
let currentSlideIdx = 0;

slides.forEach((_, idx) => {
    const dot = document.createElement('div');
    dot.className = `dot ${idx === 0 ? 'active' : ''}`;
    dot.addEventListener('click', () => moveToSlide(idx));
    dotsContainer.appendChild(dot);
});

const dots = document.querySelectorAll('.dot');

function updateSliderPosition() {
    slider.style.transform = `translateX(-${currentSlideIdx * 100}%)`;
    dots.forEach((dot, idx) => {
        dot.classList.toggle('active', idx === currentSlideIdx);
    });
}

function moveToSlide(idx) {
    currentSlideIdx = idx;
    updateSliderPosition();
}

document.getElementById('next-slide').addEventListener('click', () => {
    currentSlideIdx = (currentSlideIdx + 1) % slides.length;
    updateSliderPosition();
});

document.getElementById('prev-slide').addEventListener('click', () => {
    currentSlideIdx = (currentSlideIdx - 1 + slides.length) % slides.length;
    updateSliderPosition();
});

/* --- FAQ ACCORDION ENGINE --- */
document.querySelectorAll('.faq-trigger').forEach(trigger => {
    trigger.addEventListener('click', () => {
        const item = trigger.parentElement;
        const content = item.querySelector('.faq-content');
        const isActive = item.classList.contains('active');
        
        document.querySelectorAll('.faq-item').forEach(el => {
            el.classList.remove('active');
            el.querySelector('.faq-content').style.maxHeight = null;
        });

        if (!isActive) {
            item.classList.add('active');
            content.style.maxHeight = content.scrollHeight + "px";
        }
    });
});