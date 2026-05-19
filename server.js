// Simple scroll reveal
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('opacity-100', 'translate-y-0');
            entry.target.classList.remove('opacity-0', 'translate-y-10');
        }
    });
}, observerOptions);

document.querySelectorAll('section, header').forEach(section => {
    section.classList.add('transition-all', 'duration-1000', 'opacity-0', 'translate-y-10');
    observer.observe(section);
});

// Particle background effect
function createParticles() {
    const header = document.querySelector('header');
    if (!header) return;
    for(let i = 0; i < 20; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animation = `float ${5 + Math.random() * 5}s linear infinite`;
        particle.style.opacity = Math.random() * 0.4;
        header.appendChild(particle);
    }
}
createParticles();


const cards = document.querySelectorAll(".infra-card");

document.addEventListener("mousemove",(e)=>{

    if(window.innerWidth < 1200) return;

    const x = (window.innerWidth / 2 - e.clientX) / 90;
    const y = (window.innerHeight / 2 - e.clientY) / 90;

    cards.forEach((card,index)=>{

        const speed = (index + 1) * 0.12;

        card.style.transform =
        `translate(${x * speed}px, ${y * speed}px)`;

    });

});