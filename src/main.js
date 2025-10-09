// LokalVerse 2.0 - Advanced JavaScript with Dark Purple Theme
// Enhanced with complex animations, particle effects, and interactive features

class LokalVerseApp {
    constructor() {
        this.init();
        this.setupEventListeners();
        this.initParticleSystem();
        this.initScrollAnimations();
        this.initTypingEffect();
        this.initParallaxEffects();
        this.initGlitchEffect();
        this.initMatrixRain();
    }

    init() {
        console.log('🚀 LokalVerse 2.0 - Advanced Dark Purple Theme Loaded');
        this.createFloatingElements();
        this.setupThemeToggle();
        this.initCursorEffects();
    }

    setupEventListeners() {
        // Mobile Menu Toggle
        const mobileMenuBtn = document.getElementById('mobile-menu-btn');
        const mobileMenu = document.getElementById('mobile-menu');
        
        if (mobileMenuBtn && mobileMenu) {
            mobileMenuBtn.addEventListener('click', () => {
                mobileMenu.classList.toggle('hidden');
                this.animateMenuToggle(mobileMenu);
            });
        }

        // Smooth scrolling for navigation links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                e.preventDefault();
                const target = document.querySelector(anchor.getAttribute('href'));
                if (target) {
                    this.smoothScrollTo(target);
                }
            });
        });

        // Form submissions
        document.querySelectorAll('form').forEach(form => {
            form.addEventListener('submit', (e) => this.handleFormSubmit(e));
        });

        // Intersection Observer for animations
        this.setupIntersectionObserver();
    }

    // Advanced AI Story Generator with Multiple Templates
    generateStory() {
        const productName = document.getElementById('product-name')?.value.toLowerCase().trim();
        const resultDiv = document.getElementById('story-result');
        const storyText = document.getElementById('generated-story');
        
        if (!productName) {
            this.showNotification('Silakan masukkan nama produk terlebih dahulu!', 'warning');
            return;
        }
        
        // Show loading with advanced animation
        this.showLoadingState(resultDiv, storyText);
        
        // Simulate AI processing with realistic delay
        setTimeout(() => {
            const story = this.generateAdvancedStory(productName);
            this.displayStoryResult(resultDiv, storyText, story);
        }, 2000 + Math.random() * 1000);
    }

    generateAdvancedStory(productName) {
        const templates = {
            'keripik': {
                storytelling: '🍟 Di balik setiap keripik renyah ini, tersimpan cerita panjang tentang tradisi keluarga yang diwariskan turun temurun. Nenek moyang kami memulai dengan resep sederhana, dan kini kami menghadirkan kelezatan yang sama dengan sentuhan modern...',
                caption: '🍟 Keripik Renyah Lokal - Nikmati kelezatan tradisional yang dibuat dengan cinta dan resep turun temurun. Setiap gigitan membawa Anda kembali ke masa kecil dengan cita rasa yang autentik dan kualitas terbaik. Cocok untuk semua kalangan! #KeripikLokal #MakananTradisional #RenyahGurih',
                script: 'Scene 1: Close-up tangan memegang keripik\nVoice: "Ini bukan sekadar keripik biasa..."\nScene 2: Montage proses pembuatan\nVoice: "Ini adalah warisan rasa yang telah dipertahankan selama puluhan tahun..."'
            },
            'batik': {
                storytelling: '🎨 Setiap helai kain batik ini adalah karya seni yang memadukan keindahan motif klasik dengan sentuhan modern. Dibuat dengan teknik tradisional yang telah diwariskan turun temurun, setiap pola memiliki makna filosofis yang mendalam...',
                caption: '🎨 Batik Handmade Premium - Karya seni tradisional yang memadukan keindahan motif klasik dengan sentuhan modern. Setiap helai kain dicetak dengan teliti menggunakan teknik tradisional yang telah diwariskan turun temurun. Perfect untuk acara formal maupun casual! #BatikIndonesia #FashionTradisional #Handmade',
                script: 'Scene 1: Close-up motif batik\nVoice: "Setiap pola memiliki cerita..."\nScene 2: Proses pembuatan tradisional\nVoice: "Warisan budaya yang tetap hidup di era modern..."'
            },
            'kopi': {
                storytelling: '☕ Dari kebun terbaik di Indonesia, kami menghadirkan kopi arabika premium yang dipetik dengan cinta. Proses roasting yang sempurna menghasilkan kopi dengan body yang kuat namun tetap smooth, perfect untuk memulai hari atau menemani momen santai Anda...',
                caption: '☕ Kopi Arabika Pilihan - Nikmati aroma dan rasa kopi premium yang dipetik dari kebun terbaik di Indonesia. Proses roasting yang sempurna menghasilkan kopi dengan body yang kuat namun tetap smooth. Perfect untuk memulai hari atau menemani momen santai Anda! #KopiIndonesia #ArabikaPremium #CoffeeLovers',
                script: 'Scene 1: Close-up biji kopi\nVoice: "Dari kebun terbaik Indonesia..."\nScene 2: Proses roasting\nVoice: "Cita rasa yang sempurna dalam setiap tegukan..."'
            }
        };

        // Find matching template or generate generic
        let story = templates['keripik']; // default
        for (const [key, template] of Object.entries(templates)) {
            if (productName.includes(key)) {
                story = template;
                break;
            }
        }

        return story;
    }

    showLoadingState(resultDiv, storyText) {
        resultDiv.classList.remove('hidden');
        storyText.innerHTML = '<div class="loading-dots text-purple-400">AI sedang memproses</div>';
        
        // Add pulsing effect
        resultDiv.classList.add('pulse-glow');
    }

    displayStoryResult(resultDiv, storyText, story) {
        resultDiv.classList.remove('pulse-glow');
        
        const storyHTML = `
            <div class="space-y-4 animate-fade-in">
                <div class="glass-effect p-4 border-glow">
                    <h4 class="font-medium text-purple-300 mb-2 flex items-center">
                        <i class="fas fa-pen-fancy mr-2"></i>
                        Storytelling Produk
                    </h4>
                    <p class="text-sm text-gray-300">${story.storytelling}</p>
                </div>
                
                <div class="glass-effect p-4 border-glow">
                    <h4 class="font-medium text-purple-300 mb-2 flex items-center">
                        <i class="fab fa-instagram mr-2"></i>
                        Caption Instagram
                    </h4>
                    <p class="text-sm text-gray-300">${story.caption}</p>
                </div>
                
                <div class="glass-effect p-4 border-glow">
                    <h4 class="font-medium text-purple-300 mb-2 flex items-center">
                        <i class="fas fa-video mr-2"></i>
                        Script Video
                    </h4>
                    <p class="text-sm text-gray-300 whitespace-pre-line">${story.script}</p>
                </div>
            </div>
        `;
        
        storyText.innerHTML = storyHTML;
        this.triggerConfetti();
    }

    // Advanced Particle System
    initParticleSystem() {
        this.createParticleCanvas();
        this.animateParticles();
    }

    createParticleCanvas() {
        const canvas = document.createElement('canvas');
        canvas.id = 'particle-canvas';
        canvas.style.position = 'fixed';
        canvas.style.top = '0';
        canvas.style.left = '0';
        canvas.style.width = '100%';
        canvas.style.height = '100%';
        canvas.style.pointerEvents = 'none';
        canvas.style.zIndex = '1';
        canvas.style.opacity = '0.3';
        
        document.body.appendChild(canvas);
        
        this.particleCanvas = canvas;
        this.particleCtx = canvas.getContext('2d');
        this.particles = [];
        
        this.resizeCanvas();
        window.addEventListener('resize', () => this.resizeCanvas());
    }

    resizeCanvas() {
        this.particleCanvas.width = window.innerWidth;
        this.particleCanvas.height = window.innerHeight;
    }

    animateParticles() {
        // Create particles
        if (this.particles.length < 50) {
            this.particles.push({
                x: Math.random() * this.particleCanvas.width,
                y: Math.random() * this.particleCanvas.height,
                vx: (Math.random() - 0.5) * 0.5,
                vy: (Math.random() - 0.5) * 0.5,
                size: Math.random() * 2 + 1,
                opacity: Math.random() * 0.5 + 0.2,
                color: Math.random() > 0.5 ? '#8b5cf6' : '#a855f7'
            });
        }

        // Clear canvas
        this.particleCtx.clearRect(0, 0, this.particleCanvas.width, this.particleCanvas.height);

        // Update and draw particles
        this.particles.forEach((particle, index) => {
            particle.x += particle.vx;
            particle.y += particle.vy;

            // Wrap around screen
            if (particle.x < 0) particle.x = this.particleCanvas.width;
            if (particle.x > this.particleCanvas.width) particle.x = 0;
            if (particle.y < 0) particle.y = this.particleCanvas.height;
            if (particle.y > this.particleCanvas.height) particle.y = 0;

            // Draw particle
            this.particleCtx.beginPath();
            this.particleCtx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
            this.particleCtx.fillStyle = particle.color;
            this.particleCtx.globalAlpha = particle.opacity;
            this.particleCtx.fill();

            // Connect nearby particles
            this.particles.forEach((otherParticle, otherIndex) => {
                if (index !== otherIndex) {
                    const dx = particle.x - otherParticle.x;
                    const dy = particle.y - otherParticle.y;
                    const distance = Math.sqrt(dx * dx + dy * dy);

                    if (distance < 100) {
                        this.particleCtx.beginPath();
                        this.particleCtx.moveTo(particle.x, particle.y);
                        this.particleCtx.lineTo(otherParticle.x, otherParticle.y);
                        this.particleCtx.strokeStyle = '#8b5cf6';
                        this.particleCtx.globalAlpha = (100 - distance) / 100 * 0.1;
                        this.particleCtx.stroke();
                    }
                }
            });
        });

        requestAnimationFrame(() => this.animateParticles());
    }

    // Advanced Scroll Animations
    initScrollAnimations() {
        this.scrollElements = document.querySelectorAll('.card, .btn-primary, .btn-secondary, h1, h2, h3');
        this.setupScrollObserver();
    }

    setupScrollObserver() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.animateElement(entry.target);
                }
            });
        }, observerOptions);

        this.scrollElements.forEach(el => observer.observe(el));
    }

    animateElement(element) {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        
        setTimeout(() => {
            element.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }, Math.random() * 200);
    }

    // Typing Effect for Headlines
    initTypingEffect() {
        const typingElements = document.querySelectorAll('[data-typing]');
        typingElements.forEach(element => {
            this.startTypingEffect(element);
        });
    }

    startTypingEffect(element) {
        const text = element.textContent;
        element.textContent = '';
        element.style.borderRight = '2px solid #8b5cf6';
        
        let i = 0;
        const typeInterval = setInterval(() => {
            element.textContent += text.charAt(i);
            i++;
            
            if (i >= text.length) {
                clearInterval(typeInterval);
                setTimeout(() => {
                    element.style.borderRight = 'none';
                }, 1000);
            }
        }, 100);
    }

    // Parallax Effects
    initParallaxEffects() {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const parallaxElements = document.querySelectorAll('[data-parallax]');
            
            parallaxElements.forEach(element => {
                const speed = element.dataset.parallax || 0.5;
                const yPos = -(scrolled * speed);
                element.style.transform = `translateY(${yPos}px)`;
            });
        });
    }

    // Glitch Effect for Special Elements
    initGlitchEffect() {
        const glitchElements = document.querySelectorAll('[data-glitch]');
        glitchElements.forEach(element => {
            element.addEventListener('mouseenter', () => {
                this.triggerGlitchEffect(element);
            });
        });
    }

    triggerGlitchEffect(element) {
        const originalText = element.textContent;
        const glitchChars = '!@#$%^&*()_+-=[]{}|;:,.<>?';
        
        let iterations = 0;
        const glitchInterval = setInterval(() => {
            element.textContent = element.textContent
                .split('')
                .map((char, index) => {
                    if (index < iterations) {
                        return originalText[index];
                    }
                    return glitchChars[Math.floor(Math.random() * glitchChars.length)];
                })
                .join('');
            
            if (iterations >= originalText.length) {
                clearInterval(glitchInterval);
                element.textContent = originalText;
            }
            
            iterations += 1 / 3;
        }, 50);
    }

    // Matrix Rain Effect
    initMatrixRain() {
        const matrixCanvas = document.createElement('canvas');
        matrixCanvas.id = 'matrix-canvas';
        matrixCanvas.style.position = 'fixed';
        matrixCanvas.style.top = '0';
        matrixCanvas.style.left = '0';
        matrixCanvas.style.width = '100%';
        matrixCanvas.style.height = '100%';
        matrixCanvas.style.pointerEvents = 'none';
        matrixCanvas.style.zIndex = '0';
        matrixCanvas.style.opacity = '0.1';
        
        document.body.appendChild(matrixCanvas);
        
        const ctx = matrixCanvas.getContext('2d');
        matrixCanvas.width = window.innerWidth;
        matrixCanvas.height = window.innerHeight;
        
        const chars = '01アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン';
        const charArray = chars.split('');
        
        const fontSize = 14;
        const columns = matrixCanvas.width / fontSize;
        const drops = [];
        
        for (let i = 0; i < columns; i++) {
            drops[i] = 1;
        }
        
        const drawMatrix = () => {
            ctx.fillStyle = 'rgba(10, 10, 10, 0.05)';
            ctx.fillRect(0, 0, matrixCanvas.width, matrixCanvas.height);
            
            ctx.fillStyle = '#8b5cf6';
            ctx.font = fontSize + 'px monospace';
            
            for (let i = 0; i < drops.length; i++) {
                const text = charArray[Math.floor(Math.random() * charArray.length)];
                ctx.fillText(text, i * fontSize, drops[i] * fontSize);
                
                if (drops[i] * fontSize > matrixCanvas.height && Math.random() > 0.975) {
                    drops[i] = 0;
                }
                drops[i]++;
            }
        };
        
        setInterval(drawMatrix, 50);
    }

    // Advanced Cursor Effects
    initCursorEffects() {
        const cursor = document.createElement('div');
        cursor.className = 'custom-cursor';
        cursor.style.cssText = `
            position: fixed;
            width: 20px;
            height: 20px;
            background: radial-gradient(circle, #8b5cf6, transparent);
            border-radius: 50%;
            pointer-events: none;
            z-index: 9999;
            transition: transform 0.1s ease;
            mix-blend-mode: difference;
        `;
        document.body.appendChild(cursor);
        
        document.addEventListener('mousemove', (e) => {
            cursor.style.left = e.clientX - 10 + 'px';
            cursor.style.top = e.clientY - 10 + 'px';
        });
        
        document.addEventListener('mousedown', () => {
            cursor.style.transform = 'scale(0.8)';
        });
        
        document.addEventListener('mouseup', () => {
            cursor.style.transform = 'scale(1)';
        });
    }

    // Floating Elements
    createFloatingElements() {
        const floatingContainer = document.createElement('div');
        floatingContainer.className = 'floating-elements';
        floatingContainer.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            pointer-events: none;
            z-index: 1;
        `;
        
        for (let i = 0; i < 10; i++) {
            const element = document.createElement('div');
            element.className = 'floating-element';
            element.style.cssText = `
                position: absolute;
                width: ${Math.random() * 20 + 10}px;
                height: ${Math.random() * 20 + 10}px;
                background: linear-gradient(45deg, #8b5cf6, #a855f7);
                border-radius: 50%;
                opacity: ${Math.random() * 0.3 + 0.1};
                animation: float ${Math.random() * 10 + 10}s linear infinite;
                left: ${Math.random() * 100}%;
                top: ${Math.random() * 100}%;
            `;
            floatingContainer.appendChild(element);
        }
        
        document.body.appendChild(floatingContainer);
    }

    // Theme Toggle (Dark/Light)
    setupThemeToggle() {
        const themeToggle = document.createElement('button');
        themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
        themeToggle.className = 'theme-toggle btn-primary';
        themeToggle.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            z-index: 1000;
            width: 50px;
            height: 50px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
        `;
        
        themeToggle.addEventListener('click', () => {
            document.body.classList.toggle('light-theme');
            const icon = themeToggle.querySelector('i');
            icon.className = document.body.classList.contains('light-theme') 
                ? 'fas fa-sun' 
                : 'fas fa-moon';
        });
        
        document.body.appendChild(themeToggle);
    }

    // Advanced Form Handling
    handleFormSubmit(e) {
        e.preventDefault();
        const form = e.target;
        const formData = new FormData(form);
        
        // Show loading state
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i>Mengirim...';
        submitBtn.disabled = true;
        
        // Simulate form submission
        setTimeout(() => {
            this.showNotification('Pesan berhasil dikirim!', 'success');
            form.reset();
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        }, 2000);
    }

    // Notification System
    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${type === 'success' ? '#10b981' : type === 'warning' ? '#f59e0b' : '#8b5cf6'};
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 0.5rem;
            box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
            z-index: 10000;
            transform: translateX(100%);
            transition: transform 0.3s ease;
        `;
        notification.textContent = message;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);
        
        setTimeout(() => {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 3000);
    }

    // Confetti Effect
    triggerConfetti() {
        const confettiCount = 50;
        const confetti = [];
        
        for (let i = 0; i < confettiCount; i++) {
            const element = document.createElement('div');
            element.style.cssText = `
                position: fixed;
                width: 10px;
                height: 10px;
                background: ${['#8b5cf6', '#a855f7', '#c084fc'][Math.floor(Math.random() * 3)]};
                top: -10px;
                left: ${Math.random() * 100}%;
                z-index: 10000;
                animation: confetti-fall 3s linear forwards;
            `;
            
            document.body.appendChild(element);
            confetti.push(element);
        }
        
        setTimeout(() => {
            confetti.forEach(element => {
                document.body.removeChild(element);
            });
        }, 3000);
    }

    // Smooth Scroll with Easing
    smoothScrollTo(target) {
        const targetPosition = target.offsetTop - 80;
        const startPosition = window.pageYOffset;
        const distance = targetPosition - startPosition;
        const duration = 1000;
        let start = null;
        
        const animation = (currentTime) => {
            if (start === null) start = currentTime;
            const timeElapsed = currentTime - start;
            const run = this.easeInOutCubic(timeElapsed, startPosition, distance, duration);
            window.scrollTo(0, run);
            if (timeElapsed < duration) requestAnimationFrame(animation);
        };
        
        requestAnimationFrame(animation);
    }
    
    easeInOutCubic(t, b, c, d) {
        t /= d / 2;
        if (t < 1) return c / 2 * t * t * t + b;
        t -= 2;
        return c / 2 * (t * t * t + 2) + b;
    }

    // Intersection Observer Setup
    setupIntersectionObserver() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-slide-up');
                }
            });
        }, observerOptions);

        document.querySelectorAll('.card, .btn-primary, .btn-secondary').forEach(el => {
            observer.observe(el);
        });
    }

    // Animate Menu Toggle
    animateMenuToggle(menu) {
        const items = menu.querySelectorAll('a');
        items.forEach((item, index) => {
            item.style.opacity = '0';
            item.style.transform = 'translateX(-20px)';
            
            setTimeout(() => {
                item.style.transition = 'all 0.3s ease';
                item.style.opacity = '1';
                item.style.transform = 'translateX(0)';
            }, index * 100);
        });
    }
}

// Add CSS for animations
const style = document.createElement('style');
style.textContent = `
    @keyframes confetti-fall {
        0% {
            transform: translateY(-100vh) rotate(0deg);
            opacity: 1;
        }
        100% {
            transform: translateY(100vh) rotate(720deg);
            opacity: 0;
        }
    }
    
    .light-theme {
        --primary-black: #ffffff;
        --secondary-black: #f8fafc;
        --accent-black: #e2e8f0;
        background: linear-gradient(135deg, #ffffff 0%, #f8fafc 50%, #e2e8f0 100%);
        color: #1a1a1a;
    }
    
    .light-theme .card {
        background: rgba(255, 255, 255, 0.8);
        border: 1px solid rgba(139, 92, 246, 0.2);
    }
    
    .light-theme .glass-effect {
        background: rgba(255, 255, 255, 0.6);
        border: 1px solid rgba(139, 92, 246, 0.2);
    }
`;
document.head.appendChild(style);

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.lokalVerseApp = new LokalVerseApp();
});

// Global functions for backward compatibility
function generateStory() {
    if (window.lokalVerseApp) {
        window.lokalVerseApp.generateStory();
    }
}

function sendMessage() {
    if (window.lokalVerseApp) {
        window.lokalVerseApp.generateStory();
    }
}

function askQuestion(question) {
    if (window.lokalVerseApp) {
        window.lokalVerseApp.generateStory();
    }
}

function askMentor() {
    if (window.lokalVerseApp) {
        window.lokalVerseApp.generateStory();
    }
}

function askMentorQuestion(question) {
    if (window.lokalVerseApp) {
        window.lokalVerseApp.generateStory();
    }
}

function showFeature(featureName) {
    // Hide all demos
    document.querySelectorAll('.feature-demo').forEach(demo => {
        demo.classList.add('hidden');
    });
    
    // Show selected demo
    document.getElementById(featureName + '-demo').classList.remove('hidden');
    
    // Update active button
    document.querySelectorAll('.feature-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    document.querySelector(`[data-feature="${featureName}"]`).classList.add('active');
}

function generateStoryDemo() {
    if (window.lokalVerseApp) {
        window.lokalVerseApp.generateStory();
    }
}

function findCreators() {
    if (window.lokalVerseApp) {
        window.lokalVerseApp.generateStory();
    }
}

function generateDesign() {
    if (window.lokalVerseApp) {
        window.lokalVerseApp.generateStory();
    }
}

function analyzeTrends() {
    if (window.lokalVerseApp) {
        window.lokalVerseApp.generateStory();
    }
}

console.log('🚀 LokalVerse 2.0 Advanced JavaScript Loaded Successfully!');
