class ApexPresentationApp {
    constructor() {
        this.currentSection = 'landing';
        this.currentSlide = 1;
        this.totalSlides = 11;
        this.charts = {};
        this.animationTimers = [];
        this.dataUpdateInterval = null;
        
        this.initializeApp();
    }

    initializeApp() {
        // Wait for DOM to be fully loaded
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => this.setup());
        } else {
            this.setup();
        }
    }

    setup() {
        console.log('Initializing Apex Presentation App...');
        this.initializeElements();
        this.setupEventListeners();
        this.showSection('landing');
        this.startDataSimulation();
        this.showNotification('Welcome to Apex International!', 'success');
    }

    initializeElements() {
        // Landing page elements
        this.landingPage = document.getElementById('landingPage');
        this.viewPresentationBtn = document.getElementById('viewPresentation');
        this.view3DModelBtn = document.getElementById('view3DModel');
        this.viewDocumentationBtn = document.getElementById('viewDocumentation');
        
        // Model viewer elements
        this.modelViewer = document.getElementById('modelViewer');
        this.backFromModelBtn = document.getElementById('backFromModel');
        
        // Presentation elements
        this.presentationContainer = document.getElementById('presentationContainer');
        this.slides = document.querySelectorAll('.slide');
        this.progressBar = document.querySelector('.progress-bar');
        this.progressFill = document.querySelector('.progress-fill');
        this.navigationControls = document.getElementById('navigationControls');
        
        // Navigation buttons
        this.prevBtn = document.getElementById('prevBtn');
        this.nextBtn = document.getElementById('nextBtn');
        this.currentSlideSpan = document.getElementById('currentSlide');
        this.totalSlidesSpan = document.getElementById('totalSlides');
        this.backToLandingBtn = document.getElementById('backToLanding');
        this.backToLandingFromNavBtn = document.getElementById('backToLandingFromNav');
        
        // Set total slides
        if (this.totalSlidesSpan) {
            this.totalSlidesSpan.textContent = this.totalSlides;
        }
        
        // Notification area
        this.notificationArea = document.querySelector('.notification-area');
        if (!this.notificationArea) {
            this.createNotificationArea();
        }
        
        console.log('Elements initialized successfully');
    }

    setupEventListeners() {
        console.log('Setting up event listeners...');
        
        // Landing page buttons - with proper error handling
        if (this.viewPresentationBtn) {
            this.viewPresentationBtn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                console.log('View Presentation clicked');
                this.showNotification('Starting presentation...', 'info');
                setTimeout(() => {
                    this.showSection('presentation');
                }, 100);
            });
            console.log('View Presentation button listener added');
        } else {
            console.error('View Presentation button not found');
        }
        
        if (this.view3DModelBtn) {
            this.view3DModelBtn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                console.log('View 3D Model clicked');
                this.showNotification('Loading 3D model...', 'info');
                setTimeout(() => {
                    this.showSection('model');
                }, 100);
            });
            console.log('View 3D Model button listener added');
        } else {
            console.error('View 3D Model button not found');
        }
        
        if (this.viewDocumentationBtn) {
            this.viewDocumentationBtn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                console.log('View Documentation clicked');
                this.showNotification('Opening documentation...', 'info');
                setTimeout(() => {
                    window.open('https://feather-magnolia-048.notion.site/Apex-International-25e3eccb58ed8023af5aedf2d586b22d?pvs=73', '_blank');
                }, 200);
            });
            console.log('View Documentation button listener added');
        } else {
            console.error('View Documentation button not found');
        }

        // Model viewer back button
        if (this.backFromModelBtn) {
            this.backFromModelBtn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                console.log('Back from model clicked');
                this.showSection('landing');
            });
        }

        // Presentation navigation
        if (this.prevBtn) {
            this.prevBtn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                this.previousSlide();
            });
        }
        
        if (this.nextBtn) {
            this.nextBtn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                this.nextSlide();
            });
        }
        
        if (this.backToLandingBtn) {
            this.backToLandingBtn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                this.showSection('landing');
            });
        }
        
        if (this.backToLandingFromNavBtn) {
            this.backToLandingFromNavBtn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                this.showSection('landing');
            });
        }

        // CTA button on title slide - delayed binding
        setTimeout(() => {
            const ctaButton = document.querySelector('.cta-button');
            if (ctaButton) {
                ctaButton.addEventListener('click', (e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    console.log('CTA button clicked');
                    this.nextSlide();
                });
            }
        }, 1000);

        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (this.currentSection === 'presentation') {
                this.handleKeyboardNavigation(e);
            }
        });

        // Touch/swipe support
        this.setupTouchSupport();

        // Window events
        window.addEventListener('resize', () => this.handleResize());
        document.addEventListener('visibilitychange', () => this.handleVisibilityChange());
        
        console.log('Event listeners set up successfully');
    }

    showSection(section) {
        console.log('Showing section:', section);
        this.currentSection = section;
        
        // Force hide all sections first with important styles
        const landingPage = document.getElementById('landingPage');
        const modelViewer = document.getElementById('modelViewer');
        const presentationContainer = document.getElementById('presentationContainer');
        const progressBar = document.querySelector('.progress-bar');
        const navigationControls = document.getElementById('navigationControls');
        
        // Hide all sections with direct style manipulation
        if (landingPage) {
            landingPage.style.display = 'none';
            landingPage.classList.add('hidden');
        }
        if (modelViewer) {
            modelViewer.style.display = 'none';
            modelViewer.classList.add('hidden');
        }
        if (presentationContainer) {
            presentationContainer.style.display = 'none';
            presentationContainer.classList.add('hidden');
        }
        if (progressBar) {
            progressBar.style.display = 'none';
            progressBar.classList.add('hidden');
        }
        if (navigationControls) {
            navigationControls.style.display = 'none';
            navigationControls.classList.add('hidden');
        }
        
        // Show selected section with direct style manipulation
        switch (section) {
            case 'landing':
                console.log('Switching to landing page');
                if (landingPage) {
                    landingPage.style.display = 'flex';
                    landingPage.classList.remove('hidden');
                }
                this.pauseDataUpdates();
                break;
                
            case 'model':
                console.log('Switching to 3D model viewer');
                if (modelViewer) {
                    modelViewer.style.display = 'block';
                    modelViewer.classList.remove('hidden');
                }
                this.pauseDataUpdates();
                break;
                
            case 'presentation':
                console.log('Switching to presentation mode');
                if (presentationContainer) {
                    presentationContainer.style.display = 'block';
                    presentationContainer.classList.remove('hidden');
                }
                if (progressBar) {
                    progressBar.style.display = 'block';
                    progressBar.classList.remove('hidden');
                }
                if (navigationControls) {
                    navigationControls.style.display = 'flex';
                    navigationControls.classList.remove('hidden');
                }
                this.currentSlide = 1;
                setTimeout(() => {
                    this.updateSlideDisplay();
                    this.updateProgress();
                    this.triggerSlideAnimations();
                }, 200);
                this.resumeDataUpdates();
                break;
                
            default:
                console.warn('Unknown section:', section);
        }
        
        console.log('Section switched to:', section);
    }

    nextSlide() {
        if (this.currentSlide < this.totalSlides) {
            this.currentSlide++;
            this.updateSlideDisplay();
            this.updateProgress();
            this.triggerSlideAnimations();
            console.log('Advanced to slide:', this.currentSlide);
        }
    }

    previousSlide() {
        if (this.currentSlide > 1) {
            this.currentSlide--;
            this.updateSlideDisplay();
            this.updateProgress();
            this.triggerSlideAnimations();
            console.log('Went back to slide:', this.currentSlide);
        }
    }

    updateSlideDisplay() {
        // Hide all slides
        this.slides.forEach((slide, index) => {
            slide.classList.remove('active');
            slide.style.opacity = '0';
            slide.style.transform = 'translateX(100px)';
            slide.style.zIndex = '1';
        });
        
        // Show current slide
        const currentSlideElement = document.querySelector(`[data-slide="${this.currentSlide}"]`);
        if (currentSlideElement) {
            setTimeout(() => {
                currentSlideElement.classList.add('active');
                currentSlideElement.style.opacity = '1';
                currentSlideElement.style.transform = 'translateX(0)';
                currentSlideElement.style.zIndex = '10';
            }, 100);
        }
        
        // Update slide counter
        if (this.currentSlideSpan) {
            this.currentSlideSpan.textContent = this.currentSlide;
        }
        
        // Update navigation buttons
        if (this.prevBtn) {
            this.prevBtn.disabled = this.currentSlide === 1;
            this.prevBtn.style.opacity = this.currentSlide === 1 ? '0.5' : '1';
        }
        if (this.nextBtn) {
            this.nextBtn.disabled = this.currentSlide === this.totalSlides;
            this.nextBtn.style.opacity = this.currentSlide === this.totalSlides ? '0.5' : '1';
        }
    }

    updateProgress() {
        const progress = (this.currentSlide / this.totalSlides) * 100;
        if (this.progressFill) {
            this.progressFill.style.width = `${progress}%`;
        }
    }

    triggerSlideAnimations() {
        // Clear existing timers
        this.animationTimers.forEach(timer => clearTimeout(timer));
        this.animationTimers = [];
        
        // Trigger animations based on current slide
        const timer = setTimeout(() => {
            switch(this.currentSlide) {
                case 6: // Dashboard slide
                    this.animateCounters();
                    this.createEfficiencyChart();
                    break;
                case 7: // Analytics slide
                    this.createQualityTrendChart();
                    this.animateProgressBars();
                    break;
                case 11: // ROI slide
                    this.createROIChart();
                    break;
            }
        }, 800);
        
        this.animationTimers.push(timer);
    }

    animateCounters() {
        const counters = document.querySelectorAll('.counter');
        counters.forEach(counter => {
            const target = parseInt(counter.dataset.target);
            if (!isNaN(target)) {
                this.animateNumber(counter, 0, target, 2000);
            }
        });
    }

    animateNumber(element, start, end, duration) {
        const startTime = Date.now();
        const range = end - start;

        const updateNumber = () => {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const easeOut = 1 - Math.pow(1 - progress, 3);
            const current = Math.round(start + (range * easeOut));
            
            element.textContent = current;
            
            if (progress < 1) {
                requestAnimationFrame(updateNumber);
            }
        };
        
        requestAnimationFrame(updateNumber);
    }

    animateProgressBars() {
        const progressBars = document.querySelectorAll('.savings-item .progress');
        progressBars.forEach((bar, index) => {
            const percent = parseInt(bar.dataset.percent);
            if (!isNaN(percent)) {
                const timer = setTimeout(() => {
                    bar.style.width = `${percent}%`;
                }, index * 300);
                this.animationTimers.push(timer);
            }
        });
    }

    createEfficiencyChart() {
        const canvas = document.getElementById('efficiencyChart');
        if (!canvas || this.charts.efficiency) return;

        try {
            const ctx = canvas.getContext('2d');
            this.charts.efficiency = new Chart(ctx, {
                type: 'line',
                data: {
                    labels: ['9:00', '10:00', '11:00', '12:00', '13:00', '14:00'],
                    datasets: [{
                        label: 'Efficiency %',
                        data: [88, 92, 85, 94, 96, 93],
                        borderColor: '#1FB8CD',
                        backgroundColor: 'rgba(31, 184, 205, 0.1)',
                        tension: 0.4,
                        fill: true,
                        pointRadius: 3,
                        pointBackgroundColor: '#1FB8CD',
                        pointBorderColor: '#ffffff',
                        pointBorderWidth: 2,
                        borderWidth: 2
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: { display: false }
                    },
                    scales: {
                        y: {
                            display: true,
                            min: 80,
                            max: 100,
                            grid: { color: 'rgba(0,0,0,0.1)' },
                            ticks: {
                                callback: function(value) {
                                    return value + '%';
                                }
                            }
                        },
                        x: {
                            grid: { display: false }
                        }
                    },
                    animation: {
                        duration: 2000,
                        easing: 'easeInOutQuart'
                    }
                }
            });
        } catch (error) {
            console.error('Error creating efficiency chart:', error);
        }
    }

    createQualityTrendChart() {
        const canvas = document.getElementById('qualityTrendChart');
        if (!canvas || this.charts.qualityTrend) return;

        try {
            const ctx = canvas.getContext('2d');
            this.charts.qualityTrend = new Chart(ctx, {
                type: 'line',
                data: {
                    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
                    datasets: [{
                        label: 'Quality Score',
                        data: [82, 85, 88, 91, 94, 96, 98],
                        borderColor: '#1FB8CD',
                        backgroundColor: 'rgba(31, 184, 205, 0.1)',
                        tension: 0.4,
                        fill: true,
                        pointBackgroundColor: '#1FB8CD',
                        pointBorderColor: '#ffffff',
                        pointBorderWidth: 2,
                        pointRadius: 4,
                        borderWidth: 3
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: { display: false }
                    },
                    scales: {
                        y: {
                            beginAtZero: false,
                            min: 75,
                            max: 100,
                            grid: { color: 'rgba(0,0,0,0.1)' },
                            ticks: {
                                callback: function(value) {
                                    return value + '%';
                                }
                            }
                        },
                        x: {
                            grid: { display: false }
                        }
                    },
                    animation: {
                        duration: 2500,
                        easing: 'easeInOutQuart'
                    }
                }
            });
        } catch (error) {
            console.error('Error creating quality trend chart:', error);
        }
    }

    createROIChart() {
        const canvas = document.getElementById('roiChart');
        if (!canvas || this.charts.roi) return;

        try {
            const ctx = canvas.getContext('2d');
            this.charts.roi = new Chart(ctx, {
                type: 'line',
                data: {
                    labels: ['Year 0', 'Year 1', 'Year 2', 'Year 3', 'Year 4', 'Year 5'],
                    datasets: [{
                        label: 'ROI %',
                        data: [0, 150, 280, 420, 580, 750],
                        borderColor: '#10b981',
                        backgroundColor: 'rgba(16, 185, 129, 0.1)',
                        tension: 0.4,
                        fill: true,
                        pointBackgroundColor: '#10b981',
                        pointBorderColor: '#ffffff',
                        pointBorderWidth: 3,
                        pointRadius: 5,
                        borderWidth: 3
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: { display: false }
                    },
                    scales: {
                        y: {
                            beginAtZero: true,
                            grid: { color: 'rgba(0,0,0,0.1)' },
                            ticks: {
                                callback: function(value) {
                                    return value + '%';
                                }
                            }
                        },
                        x: {
                            grid: { display: false }
                        }
                    },
                    animation: {
                        duration: 3000,
                        easing: 'easeInOutQuart'
                    }
                }
            });
        } catch (error) {
            console.error('Error creating ROI chart:', error);
        }
    }

    startDataSimulation() {
        console.log('Starting data simulation...');
        this.updateLiveMetrics();
        this.dataUpdateInterval = setInterval(() => {
            if (this.currentSection === 'presentation') {
                this.updateLiveMetrics();
            }
        }, 3000);
    }

    updateLiveMetrics() {
        // Simulate real-time data updates
        const throughputElement = document.querySelector('[data-target="847"]');
        if (throughputElement && this.currentSection === 'presentation') {
            const newValue = 847 + Math.floor(Math.random() * 20) - 10;
            throughputElement.textContent = newValue;
        }

        const qualityElement = document.querySelector('[data-target="94"]');
        if (qualityElement && this.currentSection === 'presentation') {
            const newValue = 94 + Math.floor(Math.random() * 4) - 2;
            qualityElement.textContent = Math.max(92, Math.min(96, newValue));
        }

        // Update status indicators
        const statusDots = document.querySelectorAll('.status-dot');
        statusDots.forEach(dot => {
            dot.style.animation = 'pulse 2s ease-in-out infinite';
        });
    }

    pauseDataUpdates() {
        if (this.dataUpdateInterval) {
            clearInterval(this.dataUpdateInterval);
            this.dataUpdateInterval = null;
        }
    }

    resumeDataUpdates() {
        if (!this.dataUpdateInterval) {
            this.startDataSimulation();
        }
    }

    handleKeyboardNavigation(e) {
        switch(e.key) {
            case 'ArrowLeft':
                e.preventDefault();
                this.previousSlide();
                break;
            case 'ArrowRight':
            case ' ':
            case 'Enter':
                e.preventDefault();
                this.nextSlide();
                break;
            case 'Home':
                e.preventDefault();
                this.currentSlide = 1;
                this.updateSlideDisplay();
                this.updateProgress();
                break;
            case 'End':
                e.preventDefault();
                this.currentSlide = this.totalSlides;
                this.updateSlideDisplay();
                this.updateProgress();
                break;
            case 'Escape':
                e.preventDefault();
                this.showSection('landing');
                break;
        }
    }

    setupTouchSupport() {
        let startX = 0;
        let startY = 0;
        let isScrolling = false;
        
        document.addEventListener('touchstart', (e) => {
            if (this.currentSection !== 'presentation') return;
            startX = e.touches[0].clientX;
            startY = e.touches[0].clientY;
            isScrolling = false;
        }, { passive: true });
        
        document.addEventListener('touchmove', (e) => {
            if (this.currentSection !== 'presentation') return;
            if (!startX || !startY) return;
            
            const currentX = e.touches[0].clientX;
            const currentY = e.touches[0].clientY;
            
            const diffX = Math.abs(startX - currentX);
            const diffY = Math.abs(startY - currentY);
            
            if (diffY > diffX) {
                isScrolling = true;
            }
        }, { passive: true });
        
        document.addEventListener('touchend', (e) => {
            if (this.currentSection !== 'presentation') return;
            if (!startX || !startY || isScrolling) return;
            
            const endX = e.changedTouches[0].clientX;
            const diffX = startX - endX;
            
            if (Math.abs(diffX) > 50) {
                if (diffX > 0) {
                    this.nextSlide();
                } else {
                    this.previousSlide();
                }
            }
            
            startX = 0;
            startY = 0;
        }, { passive: true });
    }

    createNotificationArea() {
        this.notificationArea = document.createElement('div');
        this.notificationArea.className = 'notification-area';
        this.notificationArea.style.cssText = `
            position: fixed;
            top: 80px;
            right: 20px;
            z-index: 1000;
            pointer-events: none;
        `;
        document.body.appendChild(this.notificationArea);
    }

    showNotification(message, type = 'success', duration = 3000) {
        if (!this.notificationArea) {
            this.createNotificationArea();
        }
        
        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.textContent = message;
        
        const colors = {
            success: '#10b981',
            warning: '#f59e0b',
            error: '#ef4444',
            info: '#3b82f6'
        };
        
        notification.style.cssText = `
            background: ${colors[type] || colors.success};
            color: white;
            padding: 12px 16px;
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.3);
            margin-bottom: 8px;
            opacity: 0;
            transform: translateX(100%);
            transition: all 0.3s ease;
            max-width: 300px;
            pointer-events: auto;
            font-size: 14px;
            font-weight: 500;
        `;
        
        this.notificationArea.appendChild(notification);
        
        // Show animation
        requestAnimationFrame(() => {
            notification.style.opacity = '1';
            notification.style.transform = 'translateX(0)';
        });
        
        // Auto-remove
        const timer = setTimeout(() => {
            notification.style.opacity = '0';
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.remove();
                }
            }, 300);
        }, duration);
        
        this.animationTimers.push(timer);
        
        console.log(`Notification: ${message} (${type})`);
    }

    handleResize() {
        // Redraw charts on resize
        Object.values(this.charts).forEach(chart => {
            if (chart && chart.resize) {
                try {
                    chart.resize();
                } catch (error) {
                    console.warn('Chart resize error:', error);
                }
            }
        });
    }

    handleVisibilityChange() {
        if (document.hidden) {
            this.pauseDataUpdates();
            this.animationTimers.forEach(timer => clearTimeout(timer));
        } else {
            if (this.currentSection === 'presentation') {
                this.resumeDataUpdates();
            }
        }
    }

    // Public methods for external control
    destroy() {
        console.log('Destroying Apex Presentation App...');
        
        this.pauseDataUpdates();
        this.animationTimers.forEach(timer => clearTimeout(timer));
        this.animationTimers = [];
        
        Object.values(this.charts).forEach(chart => {
            if (chart && chart.destroy) {
                try {
                    chart.destroy();
                } catch (error) {
                    console.warn('Chart destroy error:', error);
                }
            }
        });
        
        this.charts = {};
    }

    // Utility method to check if all required elements are present
    validateElements() {
        const requiredElements = [
            'viewPresentation',
            'view3DModel', 
            'viewDocumentation'
        ];
        
        const missingElements = requiredElements.filter(id => !document.getElementById(id));
        
        if (missingElements.length > 0) {
            console.warn('Missing elements:', missingElements);
            return false;
        }
        
        return true;
    }
}

// Initialize the application
document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM loaded, initializing application...');
    
    // Add smooth fade-in effect
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    try {
        // Initialize the main app
        window.apexApp = new ApexPresentationApp();
        
        // Fade in the application
        setTimeout(() => {
            document.body.style.opacity = '1';
        }, 100);
        
        // Add additional debugging
        setTimeout(() => {
            const viewPresentationBtn = document.getElementById('viewPresentation');
            const view3DModelBtn = document.getElementById('view3DModel');
            const viewDocumentationBtn = document.getElementById('viewDocumentation');
            
            console.log('Button elements found:');
            console.log('viewPresentation:', !!viewPresentationBtn);
            console.log('view3DModel:', !!view3DModelBtn);
            console.log('viewDocumentation:', !!viewDocumentationBtn);
            
            if (viewPresentationBtn) {
                console.log('View Presentation button text:', viewPresentationBtn.textContent);
            }
        }, 500);
        
        console.log('Apex Presentation App initialized successfully!');
        
    } catch (error) {
        console.error('Failed to initialize application:', error);
        
        // Show error notification
        const errorDiv = document.createElement('div');
        errorDiv.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: #ef4444;
            color: white;
            padding: 20px;
            border-radius: 8px;
            z-index: 10000;
            font-family: system-ui, sans-serif;
            max-width: 300px;
            text-align: center;
        `;
        errorDiv.textContent = 'Application failed to load. Please refresh the page.';
        document.body.appendChild(errorDiv);
    }
});

// Global error handler
window.addEventListener('error', (e) => {
    console.error('Global error:', e.error);
    if (window.apexApp && window.apexApp.showNotification) {
        window.apexApp.showNotification('An error occurred, but the app continues running', 'warning');
    }
});

// Handle page unload
window.addEventListener('beforeunload', () => {
    if (window.apexApp && window.apexApp.destroy) {
        window.apexApp.destroy();
    }
});

// Export for potential external use
if (typeof module !== 'undefined' && module.exports) {
    module.exports = ApexPresentationApp;
}