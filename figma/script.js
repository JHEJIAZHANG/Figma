document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navLinks.classList.toggle('active');
        });
    }

    // Smooth Scroll for Anchor Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId && targetId !== '#') {
                document.querySelector(targetId).scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Enhanced Scroll Animations (Intersection Observer)
    const observerOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Optional: Stop observing once visible to keep it there
                // observer.unobserve(entry.target); 
            }
        });
    }, observerOptions);

    // Observe elements for generic animations
    document.querySelectorAll('.card, .section-title, .subtitle, .section-desc, .hero-text > *').forEach(el => {
        // Only add base styles if not already animated by CSS keyframes
        if (!el.style.animationName) {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            el.style.transition = 'opacity 0.8s ease-out, transform 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
            
            // Custom observer for these simple elements
            const simpleObserver = new IntersectionObserver((entries) => {
                entries.forEach(e => {
                    if (e.isIntersecting) {
                        e.target.style.opacity = '1';
                        e.target.style.transform = 'translateY(0)';
                        simpleObserver.unobserve(e.target);
                    }
                });
            }, observerOptions);
            simpleObserver.observe(el);
        }
    });

    // Timeline specific observer
    const timelineItems = document.querySelectorAll('.timeline-item');
    timelineItems.forEach(item => {
        observer.observe(item);
    });

    // Mock Code Runner Logic (for Examples page)
    const runButtons = document.querySelectorAll('.run-btn');
    
    runButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const container = e.target.closest('.editor-container');
            const output = container.querySelector('.editor-output');
            const code = container.querySelector('.editor-body').innerText;
            const exampleId = container.dataset.exampleId;

            output.style.display = 'block';
            output.innerHTML = '<span style="color: #e3b341">Compiling...</span>';

            setTimeout(() => {
                let result = '';
                // Simple mock responses based on example ID
                switch(exampleId) {
                    case 'hello':
                        result = 'Hello, World!';
                        break;
                    case 'arithmetic':
                        result = 'Sum: 15\nDifference: 5\nProduct: 50\nQuotient: 2';
                        break;
                    case 'conditional':
                        result = 'Number is positive.';
                        break;
                    case 'factorial':
                        result = 'Factorial of 5 = 120';
                        break;
                    case 'array_max':
                        result = 'Largest element given array is 9808';
                        break;
                    case 'string_reverse':
                        result = 'Original String: Hello C\nReversed String: C olleH';
                        break;
                    default:
                        result = 'Program executed successfully.';
                }
                output.innerText = result;
            }, 800);
        });
    });

    const copyButtons = document.querySelectorAll('.copy-btn');
    copyButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const container = e.target.closest('.editor-container');
            const code = container.querySelector('.editor-body').innerText;
            navigator.clipboard.writeText(code).then(() => {
                const originalText = e.target.innerText;
                e.target.innerText = 'Copied!';
                setTimeout(() => {
                    e.target.innerText = originalText;
                }, 2000);
            });
        });
    });

    // Practice Page Logic
    const challengeList = document.querySelector('.challenge-list');
    if (challengeList) {
        initPracticePage();
    }

    // Particle Background System
    initParticles();
});

// Practice Page Data & Logic
const challenges = {
    sum: {
        title: "Sum of Two Numbers",
        difficulty: "easy",
        desc: `<p>Write a C program that calculates the sum of two integers provided as input.</p>
               <p><strong>Input:</strong> Two integers, <code>a</code> and <code>b</code>.</p>
               <p><strong>Output:</strong> The sum of <code>a</code> and <code>b</code>.</p>`,
        template: `#include <stdio.h>\n\nint main() {\n    int a = 5;\n    int b = 10;\n    int sum = a + b;\n    \n    printf("%d", sum);\n    \n    return 0;\n}`,
        testCases: [
            { input: "5, 10", expected: "15" },
            { input: "-3, 3", expected: "0" }
        ],
        validate: (code) => code.includes('+') && code.includes('printf')
    },
    factorial: {
        title: "Factorial Calculator",
        difficulty: "medium",
        desc: `<p>Write a function to calculate the factorial of a number <code>n</code>.</p>
               <p><strong>Input:</strong> An integer <code>n</code>.</p>
               <p><strong>Output:</strong> The factorial of <code>n</code>.</p>`,
        template: `#include <stdio.h>\n\nint main() {\n    int n = 5;\n    int fact = 1;\n    // Write your logic here\n    \n    printf("%d", fact);\n    return 0;\n}`,
        testCases: [
            { input: "5", expected: "120" },
            { input: "3", expected: "6" }
        ],
        validate: (code) => (code.includes('for') || code.includes('while')) && code.includes('*')
    },
    palindrome: {
        title: "Palindrome Checker",
        difficulty: "medium",
        desc: `<p>Check if a given number is a palindrome.</p>`,
        template: `#include <stdio.h>\n\nint main() {\n    // Check palindrome\n    return 0;\n}`,
        testCases: [
            { input: "121", expected: "True" },
            { input: "123", expected: "False" }
        ],
        validate: (code) => code.includes('while') || code.includes('if')
    },
    reverse: {
        title: "Reverse Array",
        difficulty: "hard",
        desc: `<p>Reverse the elements of an array.</p>`,
        template: `#include <stdio.h>\n\nint main() {\n    // Reverse array logic\n    return 0;\n}`,
        testCases: [
            { input: "[1, 2, 3]", expected: "[3, 2, 1]" }
        ],
        validate: (code) => code.includes('[') && code.includes('for')
    }
};

function initPracticePage() {
    const challengeItems = document.querySelectorAll('.challenge-item');
    const titleEl = document.getElementById('problem-title');
    const diffEl = document.getElementById('problem-difficulty');
    const descEl = document.getElementById('problem-desc');
    const codeEditor = document.getElementById('code-editor');
    const testCasesList = document.getElementById('test-cases');
    const runBtn = document.querySelector('.run-code-btn');
    const consoleBody = document.querySelector('.console-body');
    const modal = document.getElementById('success-modal');
    const closeModal = document.querySelector('.close-modal');

    let currentChallenge = 'sum';

    // Switch Challenge
    challengeItems.forEach(item => {
        item.addEventListener('click', () => {
            // Update UI Active State
            challengeItems.forEach(i => i.classList.remove('active'));
            item.classList.add('active');

            // Load Data
            const id = item.dataset.id;
            currentChallenge = id;
            const data = challenges[id];

            titleEl.innerText = data.title;
            diffEl.innerText = data.difficulty;
            diffEl.className = `difficulty-badge ${data.difficulty}`;
            descEl.innerHTML = data.desc;
            codeEditor.innerText = data.template;

            // Reset Test Cases
            renderTestCases(data.testCases);
            consoleBody.innerText = 'Waiting for execution...';
        });
    });

    function renderTestCases(cases) {
        testCasesList.innerHTML = cases.map(c => 
            `<li class="test-case pending"><i class="fas fa-circle-notch"></i> Input: ${c.input} -> Expected: ${c.expected}</li>`
        ).join('');
    }

    // Run Code Logic
    runBtn.addEventListener('click', () => {
        const code = codeEditor.innerText;
        const data = challenges[currentChallenge];
        
        consoleBody.innerHTML = '<span style="color: #e3b341">Compiling and running...</span>';
        
        // Mock Processing Time
        setTimeout(() => {
            const isValid = data.validate(code);
            
            if (isValid) {
                // Success Scenario
                consoleBody.innerHTML = '<span class="success-msg">Build Success! Running tests...</span>';
                
                // Animate Test Cases
                const cases = testCasesList.querySelectorAll('.test-case');
                cases.forEach((c, index) => {
                    setTimeout(() => {
                        c.className = 'test-case success';
                        c.querySelector('i').className = 'fas fa-check-circle';
                    }, index * 500);
                });

                // Show Success Modal
                setTimeout(() => {
                    modal.classList.add('show');
                    confettiEffect();
                }, cases.length * 500 + 500);

            } else {
                // Failure Scenario
                consoleBody.innerHTML = '<span class="error-msg">Compilation Error: Syntax invalid or missing logic.</span>\nCheck if you included required logic.';
                
                const cases = testCasesList.querySelectorAll('.test-case');
                cases.forEach(c => {
                    c.className = 'test-case fail';
                    c.querySelector('i').className = 'fas fa-times-circle';
                });
            }
        }, 1000);
    });

    closeModal.addEventListener('click', () => {
        modal.classList.remove('show');
    });
}

function confettiEffect() {
    const colors = ['#1f6feb', '#2ea043', '#e3b341', '#f85149', '#ffffff'];
    
    for (let i = 0; i < 100; i++) {
        const confetti = document.createElement('div');
        confetti.style.position = 'fixed';
        confetti.style.width = '10px';
        confetti.style.height = '10px';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.top = '50%';
        confetti.style.left = '50%';
        confetti.style.zIndex = '3000';
        confetti.style.borderRadius = '50%';
        document.body.appendChild(confetti);

        const angle = Math.random() * Math.PI * 2;
        const velocity = Math.random() * 200 + 50;
        const tx = Math.cos(angle) * velocity;
        const ty = Math.sin(angle) * velocity;

        confetti.animate([
            { transform: 'translate(0, 0) scale(1)', opacity: 1 },
            { transform: `translate(${tx}px, ${ty}px) scale(0)`, opacity: 0 }
        ], {
            duration: 1000 + Math.random() * 1000,
            easing: 'cubic-bezier(0, .9, .57, 1)',
            fill: 'forwards'
        });

        setTimeout(() => confetti.remove(), 2000);
    }
}

function initParticles() {
    const canvas = document.getElementById('particles-canvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    let particlesArray;

    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.directionX = (Math.random() * 0.4) - 0.2;
            this.directionY = (Math.random() * 0.4) - 0.2;
            this.size = Math.random() * 2 + 1;
        }

        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2, false);
            ctx.fillStyle = 'rgba(31, 111, 235, 0.2)'; // Accent color with low opacity
            ctx.fill();
        }

        update() {
            if (this.x > canvas.width || this.x < 0) {
                this.directionX = -this.directionX;
            }
            if (this.y > canvas.height || this.y < 0) {
                this.directionY = -this.directionY;
            }
            this.x += this.directionX;
            this.y += this.directionY;
            this.draw();
        }
    }

    function init() {
        particlesArray = [];
        let numberOfParticles = (canvas.height * canvas.width) / 9000;
        for (let i = 0; i < numberOfParticles; i++) {
            particlesArray.push(new Particle());
        }
    }

    function animate() {
        requestAnimationFrame(animate);
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        for (let i = 0; i < particlesArray.length; i++) {
            particlesArray[i].update();
        }
        connect();
    }

    function connect() {
        let opacityValue = 1;
        for (let a = 0; a < particlesArray.length; a++) {
            for (let b = a; b < particlesArray.length; b++) {
                let distance = ((particlesArray[a].x - particlesArray[b].x) * (particlesArray[a].x - particlesArray[b].x)) +
                               ((particlesArray[a].y - particlesArray[b].y) * (particlesArray[a].y - particlesArray[b].y));
                if (distance < (canvas.width/7) * (canvas.height/7)) {
                    opacityValue = 1 - (distance / 20000);
                    ctx.strokeStyle = 'rgba(31, 111, 235,' + opacityValue * 0.15 + ')';
                    ctx.lineWidth = 1;
                    ctx.beginPath();
                    ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
                    ctx.lineTo(particlesArray[b].x, particlesArray[b].y);
                    ctx.stroke();
                }
            }
        }
    }

    init();
    animate();

    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        init();
    });
}
