/**
 * 7atta Gift JavaScript - Full Version with Particles
 * Preloader (Logo only), Scroll to Top, Active Nav, 3D Tilt, Floating Particles
 */

(function() {
    'use strict';

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

    function init() {
        console.log('7atta Gift - Initialized ✓');

        // PRELOADER - Logo only
        const preloader = document.getElementById('preloader');
        if (preloader) {
            window.addEventListener('load', function() {
                setTimeout(function() {
                    preloader.classList.add('fade-out');
                    setTimeout(function() {
                        preloader.style.display = 'none';
                    }, 800);
                }, 500);
            });
        }

        // SCROLL PROGRESS BAR
        const progressBar = document.getElementById('scrollProgress');
        if (progressBar) {
            window.addEventListener('scroll', function() {
                const winScroll = window.scrollY || document.documentElement.scrollTop;
                const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
                if (height > 0) {
                    progressBar.style.width = ((winScroll / height) * 100) + '%';
                }
            }, { passive: true });
        }

        // SCROLL TO TOP BUTTON
        const scrollTopBtn = document.getElementById('scrollTopBtn');
        if (scrollTopBtn) {
            window.addEventListener('scroll', function() {
                if (window.scrollY > 300) {
                    scrollTopBtn.classList.add('show');
                } else {
                    scrollTopBtn.classList.remove('show');
                }
            });
            
            scrollTopBtn.addEventListener('click', function() {
                window.scrollTo({ top: 0, behavior: 'smooth' });
            });
        }

        // ACTIVE NAVIGATION LINK
        const sections = document.querySelectorAll('section');
        const navLinks = document.querySelectorAll('.nav-link');
        
        function updateActiveLink() {
            let current = '';
            const scrollPosition = window.scrollY + 150;
            
            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.clientHeight;
                if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                    current = section.getAttribute('id');
                }
            });
            
            navLinks.forEach(link => {
                link.classList.remove('active');
                const href = link.getAttribute('href');
                if (href === '#' + current) {
                    link.classList.add('active');
                }
            });
        }
        
        window.addEventListener('scroll', updateActiveLink);
        updateActiveLink();

        // REVEAL ON SCROLL
        const revealElements = document.querySelectorAll('.reveal-element');
        if (revealElements.length > 0) {
            if ('IntersectionObserver' in window) {
                const revealObserver = new IntersectionObserver(function(entries) {
                    entries.forEach(function(entry) {
                        if (entry.isIntersecting) {
                            entry.target.classList.add('active');
                            revealObserver.unobserve(entry.target);
                        }
                    });
                }, { threshold: 0.01, rootMargin: '0px 0px -10px 0px' });
                revealElements.forEach(function(el) {
                    revealObserver.observe(el);
                });
            } else {
                revealElements.forEach(function(el) {
                    el.classList.add('active');
                });
            }
        }

        // 3D TILT ENGINE
        const isTouchDevice = ('ontouchstart' in window) || (navigator.maxTouchPoints > 0);
        
        function apply3DTilt(selector) {
            if (isTouchDevice) return;
            
            const items = document.querySelectorAll(selector);
            items.forEach(function(item) {
                item.style.transition = 'transform 0.4s ease-out, box-shadow 0.4s ease-out';
                
                item.addEventListener('mousemove', function(e) {
                    const rect = item.getBoundingClientRect();
                    const x = e.clientX - rect.left;
                    const y = e.clientY - rect.top;
                    const midX = rect.width / 2;
                    const midY = rect.height / 2;
                    const angleX = ((midY - y) / midY) * 6;
                    const angleY = ((x - midX) / midX) * 6;
                    
                    item.style.transform = 'perspective(800px) rotateX(' + angleX + 'deg) rotateY(' + angleY + 'deg) scale(1.02)';
                    item.style.boxShadow = '0 15px 35px rgba(194, 155, 71, 0.25)';
                    item.style.transition = 'transform 0.05s ease-out, box-shadow 0.1s ease-out';
                });
                
                item.addEventListener('mouseleave', function() {
                    item.style.transform = 'perspective(800px) rotateX(0deg) rotateY(0deg) scale(1)';
                    item.style.boxShadow = 'none';
                    item.style.transition = 'transform 0.4s ease-out, box-shadow 0.4s ease-out';
                });
            });
        }

        apply3DTilt('#hero3DCard');
        apply3DTilt('.tilt-card');

        // NAVBAR SCROLL EFFECT
        const mainNav = document.getElementById('mainNav');
        if (mainNav) {
            window.addEventListener('scroll', function() {
                if (window.scrollY > 40) {
                    mainNav.classList.add('py-1', 'bg-[#034833]/95', 'shadow-xl');
                    mainNav.classList.remove('bg-[#034833]/80');
                } else {
                    mainNav.classList.remove('py-1', 'bg-[#034833]/95', 'shadow-xl');
                    mainNav.classList.add('bg-[#034833]/80');
                }
            }, { passive: true });
        }

        // MOBILE MENU
        const menuBtn = document.getElementById('menuBtn');
        const mobileMenu = document.getElementById('mobileMenu');
        const bar1 = document.getElementById('bar1');
        const bar2 = document.getElementById('bar2');

        if (menuBtn && mobileMenu && bar1 && bar2) {
            menuBtn.addEventListener('click', function() {
                mobileMenu.classList.toggle('hidden');
                bar1.classList.toggle('rotate-45');
                bar1.classList.toggle('translate-y-1');
                bar2.classList.toggle('-rotate-45');
                bar2.classList.toggle('-translate-y-1');
            });
            
            const mobileLinks = mobileMenu.querySelectorAll('a');
            mobileLinks.forEach(function(link) {
                link.addEventListener('click', function() {
                    mobileMenu.classList.add('hidden');
                    bar1.classList.remove('rotate-45', 'translate-y-1');
                    bar2.classList.remove('-rotate-45', '-translate-y-1');
                });
            });
        }

        // VIDEO AUTOPLAY (with .webm support)
        const videos = document.querySelectorAll('video');
        videos.forEach(function(video) {
            video.muted = true;
            video.setAttribute('playsinline', 'true');
            video.play().catch(function(e) {
                console.log('Video autoplay prevented:', e);
            });
        });

        // SMOOTH SCROLL
        const anchorLinks = document.querySelectorAll('a[href^="#"]:not([href="#"])');
        anchorLinks.forEach(function(link) {
            link.addEventListener('click', function(e) {
                const targetId = link.getAttribute('href');
                if (targetId && targetId !== '#') {
                    const targetElement = document.querySelector(targetId);
                    if (targetElement) {
                        e.preventDefault();
                        const navHeight = document.getElementById('mainNav')?.offsetHeight || 70;
                        const targetPosition = targetElement.getBoundingClientRect().top + window.scrollY - navHeight;
                        window.scrollTo({ top: targetPosition, behavior: 'smooth' });
                    }
                }
            });
        });

        // LOGO FALLBACK
        const logoImg = document.querySelector('img[alt="7atta Gift Logo"]');
        if (logoImg) {
            logoImg.onerror = function() {
                this.style.display = 'none';
                const fallback = document.createElement('div');
                fallback.className = 'w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-[#034833] border border-[#c29b47]/30 flex items-center justify-center font-arabic text-[#c29b47] font-extrabold text-sm sm:text-lg pb-1 shadow-md';
                fallback.innerText = 'ح';
                if (this.parentNode) {
                    this.parentNode.insertBefore(fallback, this.nextSibling);
                }
            };
        }

        // VIDEO FALLBACK
        videos.forEach(function(video) {
            video.onerror = function() {
                const parent = this.parentElement;
                if (parent && !parent.querySelector('.video-fallback')) {
                    const fallback = document.createElement('div');
                    fallback.className = 'video-fallback absolute inset-0 bg-gradient-to-br from-[#034833] to-[#0b1613] flex items-center justify-center';
                    fallback.innerHTML = '<span class="text-[#c29b47] text-xs uppercase">7atta Gift</span>';
                    parent.style.position = 'relative';
                    parent.appendChild(fallback);
                    this.style.display = 'none';
                }
            };
        });

        // FLOATING PARTICLES BACKGROUND
        function createParticles() {
            const container = document.getElementById('particles-bg');
            if (!container) return;
            
            container.innerHTML = '';
            
            // Static background particles
            for (let i = 0; i < 15; i++) {
                const particle = document.createElement('div');
                particle.classList.add('static-particle');
                const size = Math.random() * 80 + 40;
                particle.style.width = size + 'px';
                particle.style.height = size + 'px';
                particle.style.left = Math.random() * 100 + '%';
                particle.style.top = Math.random() * 100 + '%';
                particle.style.animationDelay = Math.random() * 4 + 's';
                particle.style.animationDuration = (Math.random() * 3 + 3) + 's';
                container.appendChild(particle);
            }
            
            // Floating particles that move up
            function createFloatingParticle() {
                const particle = document.createElement('div');
                particle.classList.add('particle');
                const size = Math.random() * 30 + 10;
                particle.style.width = size + 'px';
                particle.style.height = size + 'px';
                particle.style.left = Math.random() * 100 + '%';
                particle.style.animationDuration = (Math.random() * 8 + 6) + 's';
                particle.style.animationDelay = '0s';
                particle.style.opacity = Math.random() * 0.5 + 0.2;
                container.appendChild(particle);
                
                setTimeout(() => {
                    if (particle && particle.remove) particle.remove();
                }, parseFloat(particle.style.animationDuration) * 1000);
            }
            
            setInterval(() => {
                if (document.hasFocus() && window.innerWidth > 768) {
                    createFloatingParticle();
                }
            }, 1200);
            
            for (let i = 0; i < 8; i++) {
                setTimeout(() => createFloatingParticle(), i * 300);
            }
        }
        
        createParticles();

        console.log('7atta Gift - All features loaded ✓');
        console.log('3D Tilt:', isTouchDevice ? 'Disabled (touch device)' : 'Enabled');
        console.log('Floating particles: Enabled');
    }
})(); 