document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Menu Toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('.main-nav');

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            menuToggle.classList.toggle('active'); // Optional: for animating the hamburger icon
        });
    }

    // 2. Smooth Scrolling for Navigation Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                // Close mobile menu if open
                if (navMenu.classList.contains('active')) {
                    navMenu.classList.remove('active');
                    if (menuToggle) menuToggle.classList.remove('active');
                }

                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // 3. Scroll-based Animations (e.g., fade-in sections)
    const animateOnScrollElements = document.querySelectorAll('.animate-on-scroll');
    const observerOptions = {
        root: null, // viewport
        rootMargin: '0px',
        threshold: 0.1 // Trigger when 10% of the element is visible
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target); // Stop observing once animated
            }
        });
    }, observerOptions);

    animateOnScrollElements.forEach(el => {
        observer.observe(el);
    });

    // 4. Dream Incubation Form Handling
    const dreamForm = document.getElementById('dream-incubation-form');
    const themeOptions = document.querySelectorAll('.theme-option');
    const scenarioInput = document.getElementById('dream-scenario');
    const outcomeInput = document.getElementById('dream-outcome');
    const intensitySlider = document.getElementById('dream-intensity');
    const intensityValueDisplay = document.getElementById('intensity-value');
    const durationSlider = document.getElementById('dream-duration');
    const durationValueDisplay = document.getElementById('duration-value');
    const userName = document.getElementById('user-name');
    const userEmail = document.getElementById('user-email');
    const dreamSummaryDisplay = document.getElementById('dream-summary-content'); // Area to display dynamic summary
    const formMessage = document.getElementById('form-message');

    let selectedTheme = ''; // To store the currently selected theme

    // Initialize slider displays
    if (intensitySlider && intensityValueDisplay) {
        intensityValueDisplay.textContent = intensitySlider.value;
    }
    if (durationSlider && durationValueDisplay) {
        durationValueDisplay.textContent = durationSlider.value;
    }

    // Function to update the dynamic dream summary
    function updateDreamSummary() {
        if (!dreamSummaryDisplay) return;

        const currentScenario = scenarioInput ? scenarioInput.value.trim() : 'a new adventure';
        const currentOutcome = outcomeInput ? outcomeInput.value.trim() : 'an exciting resolution';
        const currentIntensity = intensitySlider ? intensitySlider.value : 5;
        const currentDuration = durationSlider ? durationSlider.value : 8;

        let summaryText = `You are requesting a dream incubation experience.`;
        if (selectedTheme) {
            summaryText += `\nTheme: "${selectedTheme}"`;
        }
        if (currentScenario) {
            summaryText += `\nScenario: "${currentScenario}"`;
        }
        if (currentOutcome) {
            summaryText += `\nDesired Outcome: "${currentOutcome}"`;
        }
        summaryText += `\nIntensity Level: ${currentIntensity}/10`;
        summaryText += `\nDuration: ${currentDuration} hours`;

        dreamSummaryDisplay.textContent = summaryText;
    }

    // Theme selection logic
    if (themeOptions.length > 0) {
        themeOptions.forEach(option => {
            option.addEventListener('click', () => {
                // Remove 'selected' from all other options
                themeOptions.forEach(opt => opt.classList.remove('selected'));
                // Add 'selected' to the clicked option
                option.classList.add('selected');
                selectedTheme = option.dataset.theme; // Get theme from data attribute
                updateDreamSummary();
            });
        });
    }

    // Update slider value display and dream summary on input
    if (intensitySlider && intensityValueDisplay) {
        intensitySlider.addEventListener('input', () => {
            intensityValueDisplay.textContent = intensitySlider.value;
            updateDreamSummary();
        });
    }
    if (durationSlider && durationValueDisplay) {
        durationSlider.addEventListener('input', () => {
            durationValueDisplay.textContent = durationSlider.value;
            updateDreamSummary();
        });
    }
    if (scenarioInput) {
        scenarioInput.addEventListener('input', updateDreamSummary);
    }
    if (outcomeInput) {
        outcomeInput.addEventListener('input', updateDreamSummary);
    }

    // Initial summary update
    updateDreamSummary();

    // Form submission
    if (dreamForm) {
        dreamForm.addEventListener('submit', async (e) => {
            e.preventDefault(); // Prevent default form submission

            // Clear previous messages
            if (formMessage) {
                formMessage.textContent = '';
                formMessage.className = 'form-message'; // Reset classes
            }

            // Basic Validation
            if (!selectedTheme) {
                if (formMessage) {
                    formMessage.textContent = 'Please select a dream theme.';
                    formMessage.classList.add('error');
                }
                return;
            }
            if (!userName || !userName.value.trim()) {
                if (formMessage) {
                    formMessage.textContent = 'Please enter your name.';
                    formMessage.classList.add('error');
                }
                userName.focus();
                return;
            }
            if (!userEmail || !userEmail.value.trim() || !userEmail.value.includes('@')) {
                if (formMessage) {
                    formMessage.textContent = 'Please enter a valid email address.';
                    formMessage.classList.add('error');
                }
                userEmail.focus();
                return;
            }

            // Collect form data
            const formData = {
                theme: selectedTheme,
                scenario: scenarioInput ? scenarioInput.value.trim() : '',
                outcome: outcomeInput ? outcomeInput.value.trim() : '',
                intensity: intensitySlider ? intensitySlider.value : 5,
                duration: durationSlider ? durationSlider.value : 8,
                name: userName.value.trim(),
                email: userEmail.value.trim()
            };

            // Simulate an API call
            if (formMessage) {
                formMessage.textContent = 'Sending your dream request...';
                formMessage.classList.add('loading');
            }

            try {
                // In a real application, you would send this to a backend server
                // const response = await fetch('/api/incubate-dream', {
                //     method: 'POST',
                //     headers: { 'Content-Type': 'application/json' },
                //     body: JSON.stringify(formData)
                // });
                // const result = await response.json();

                await new Promise(resolve => setTimeout(resolve, 2000)); // Simulate network delay

                // Simulate success or failure
                const success = Math.random() > 0.1; // 90% chance of success

                if (success) {
                    if (formMessage) {
                        formMessage.textContent = 'Dream request received! Our specialists will contact you shortly.';
                        formMessage.classList.remove('loading');
                        formMessage.classList.add('success');
                    }
                    // Clear the form fields
                    themeOptions.forEach(opt => opt.classList.remove('selected'));
                    selectedTheme = '';
                    if (scenarioInput) scenarioInput.value = '';
                    if (outcomeInput) outcomeInput.value = '';
                    if (intensitySlider) intensitySlider.value = 5;
                    if (durationSlider) durationSlider.value = 8;
                    if (userName) userName.value = '';
                    if (userEmail) userEmail.value = '';
                    updateDreamSummary(); // Update summary to reflect cleared form
                } else {
                    throw new Error('Failed to process dream request.');
                }

            } catch (error) {
                console.error('Submission error:', error);
                if (formMessage) {
                    formMessage.textContent = `Error: ${error.message || 'Something went wrong. Please try again.'}`;
                    formMessage.classList.remove('loading');
                    formMessage.classList.add('error');
                }
            }
        });
    }

    // 5. Simple interactive element (e.g., FAQ accordions)
    const faqItems = document.querySelectorAll('.faq-item');
    if (faqItems.length > 0) {
        faqItems.forEach(item => {
            const header = item.querySelector('.faq-header');
            const content = item.querySelector('.faq-content');

            if (header && content) {
                header.addEventListener('click', () => {
                    item.classList.toggle('active');
                    if (item.classList.contains('active')) {
                        content.style.maxHeight = content.scrollHeight + 'px';
                    } else {
                        content.style.maxHeight = '0';
                    }
                });
            }
        });
    }
});