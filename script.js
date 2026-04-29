/**
 * Cúpula Capital - Landing Page Scripts
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // 0. Capture UTM parameters from URL and populate hidden fields
    const urlParams = new URLSearchParams(window.location.search);
    const utmFields = ['utm_source', 'utm_campaign', 'utm_medium', 'utm_content'];
    
    utmFields.forEach(param => {
        if (urlParams.has(param)) {
            const input = document.getElementById(param);
            if (input) {
                input.value = urlParams.get(param);
            }
        }
    });

    // 1. Navbar Scroll Effect
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 2. Reveal Animations on Scroll (Intersection Observer)
    const revealElements = document.querySelectorAll('.reveal-up');
    
    const revealCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // Optional: Stop observing once revealed
                // observer.unobserve(entry.target);
            }
        });
    };
    
    const revealOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };
    
    const revealObserver = new IntersectionObserver(revealCallback, revealOptions);
    
    revealElements.forEach(el => {
        revealObserver.observe(el);
    });

    // Trigger reveal for elements already in viewport on load
    setTimeout(() => {
        revealElements.forEach(el => {
            const rect = el.getBoundingClientRect();
            if (rect.top < window.innerHeight) {
                el.classList.add('active');
            }
        });
    }, 100);

    // 3. Modal Logic
    const modal = document.getElementById('leadModal');
    const ctaTriggers = document.querySelectorAll('.cta-trigger');
    const closeModalBtn = document.getElementById('closeModal');
    
    const openModal = () => {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden'; // Prevent scrolling
    };
    
    const closeModal = () => {
        modal.classList.remove('active');
        document.body.style.overflow = ''; // Restore scrolling
    };

    ctaTriggers.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            openModal();
        });
    });

    closeModalBtn.addEventListener('click', closeModal);
    
    // Close modal on overlay click
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeModal();
        }
    });

    // 4. Form Submission Handling
    const leadForm = document.getElementById('leadForm');
    
    if (leadForm) {
        leadForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Get form values
            const formData = {
                name: document.getElementById('name').value,
                email: document.getElementById('email').value,
                whatsapp: document.getElementById('whatsapp').value,
                investment: document.getElementById('investment').value,
                consortium_experience: document.getElementById('consortium_experience').value,
                utm_source: document.getElementById('utm_source').value,
                utm_campaign: document.getElementById('utm_campaign').value,
                utm_medium: document.getElementById('utm_medium').value,
                utm_content: document.getElementById('utm_content').value
            };
            
            // Here you would typically send the data to a backend or CRM
            console.log('Lead Capturado:', formData);
            
            const submitBtn = leadForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerText;
            submitBtn.innerText = 'Enviando...';
            submitBtn.disabled = true;

            // URL do Webhook do seu CRM (Make, Zapier, RD Station, ActiveCampaign, etc)
            const WEBHOOK_URL = 'https://api.datacrazy.io/v1/crm/api/crm/flows/webhooks/5e740a07-2e3b-4af4-81a4-37dd6c6048d3/eecf6976-6893-490f-b6d8-f9e9d788a0b1';
            
            fetch(WEBHOOK_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData)
            })
            .then(response => {
                // Considera sucesso se o status for 2xx ou se a requisição for aceita (opaque response)
                if (response.ok || response.type === 'opaque' || response.status === 200) {
                    // Success state
                    submitBtn.innerText = 'Solicitação Enviada!';
                    submitBtn.style.background = 'var(--success-green)';
                    submitBtn.style.color = '#fff';
                    
                    // Reset form after delay
                    setTimeout(() => {
                        leadForm.reset();
                        closeModal();
                        
                        // Restore button
                        setTimeout(() => {
                            submitBtn.innerText = originalText;
                            submitBtn.style.background = '';
                            submitBtn.style.color = '';
                            submitBtn.disabled = false;
                        }, 500);
                        
                    }, 2000);
                } else {
                    throw new Error('Erro na resposta do webhook');
                }
            })
            .catch(error => {
                console.error('Erro ao enviar lead:', error);
                // Error state
                submitBtn.innerText = 'Erro ao enviar. Tente novamente.';
                submitBtn.style.background = 'var(--danger-red)';
                submitBtn.style.color = '#fff';
                
                // Restore button after delay
                setTimeout(() => {
                    submitBtn.innerText = originalText;
                    submitBtn.style.background = '';
                    submitBtn.style.color = '';
                    submitBtn.disabled = false;
                }, 3000);
            });
        });
    }

});
