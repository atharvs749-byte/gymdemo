/* ==========================================================================
   APEX FORGE - INTERACTIVE JAVASCRIPT LOGIC
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

    // 1. MOBILE NAVIGATION TOGGLE
    const mobileToggle = document.querySelector('.mobile-toggle');
    const navLinks = document.querySelector('.nav-links');
    const navItems = document.querySelectorAll('.nav-links a');

    mobileToggle.addEventListener('click', () => {
        mobileToggle.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    // Close mobile menu when a link is clicked
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            mobileToggle.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });

    // 2. STICKY NAVBAR SCROLL ACTION
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 3. WEEKLY CLASS SCHEDULE DATABASE
    const classSchedule = {
        monday: [
            { title: "HIIT Cardio", time: "07:00 AM - 08:00 AM", trainer: "Sarah Jenkins", intensity: "high", spots: 5 },
            { title: "Barbell Strength", time: "09:00 AM - 10:30 AM", trainer: "Marcus Vance", intensity: "high", spots: 3 },
            { title: "Power Hour", time: "12:00 PM - 01:00 PM", trainer: "Marcus Vance", intensity: "high", spots: 8 },
            { title: "MetCon Metabolic", time: "05:30 PM - 06:30 PM", trainer: "Sarah Jenkins", intensity: "high", spots: 12 },
            { title: "Yoga Recovery", time: "07:00 PM - 08:00 PM", trainer: "David Choi", intensity: "low", spots: 15 }
        ],
        tuesday: [
            { title: "Calisthenics Flow", time: "08:00 AM - 09:30 AM", trainer: "Marcus Vance", intensity: "medium", spots: 6 },
            { title: "Olympic Weightlifting", time: "10:00 AM - 11:30 AM", trainer: "Marcus Vance", intensity: "high", spots: 2 },
            { title: "Core Conditioning", time: "04:00 PM - 05:00 PM", trainer: "Sarah Jenkins", intensity: "medium", spots: 10 },
            { title: "Hypertrophy Chest & Back", time: "06:00 PM - 07:30 PM", trainer: "David Choi", intensity: "high", spots: 4 }
        ],
        wednesday: [
            { title: "Cardio Kickboxing", time: "07:00 AM - 08:00 AM", trainer: "Sarah Jenkins", intensity: "high", spots: 9 },
            { title: "HIIT Core Blast", time: "12:00 PM - 01:00 PM", trainer: "Sarah Jenkins", intensity: "high", spots: 7 },
            { title: "Powerlifting Squats", time: "05:30 PM - 07:00 PM", trainer: "Marcus Vance", intensity: "high", spots: 3 },
            { title: "Mobility Flow", time: "07:30 PM - 08:30 PM", trainer: "David Choi", intensity: "low", spots: 14 }
        ],
        thursday: [
            { title: "Calisthenics Skills", time: "08:00 AM - 09:30 AM", trainer: "Marcus Vance", intensity: "medium", spots: 8 },
            { title: "MetCon Conditioning", time: "10:00 AM - 11:00 AM", trainer: "Sarah Jenkins", intensity: "high", spots: 5 },
            { title: "Hypertrophy Legs & Glutes", time: "06:00 PM - 07:30 PM", trainer: "David Choi", intensity: "high", spots: 2 },
            { title: "Yoga Recovery Flow", time: "07:45 PM - 08:45 PM", trainer: "David Choi", intensity: "low", spots: 18 }
        ],
        friday: [
            { title: "Barbell Conditioning", time: "07:00 AM - 08:30 AM", trainer: "Marcus Vance", intensity: "high", spots: 4 },
            { title: "MetCon Express", time: "12:00 PM - 01:00 PM", trainer: "Sarah Jenkins", intensity: "high", spots: 11 },
            { title: "Strength Builder Pro", time: "05:30 PM - 07:00 PM", trainer: "Marcus Vance", intensity: "high", spots: 3 },
            { title: "Friday Night Fight HIIT", time: "07:30 PM - 08:30 PM", trainer: "Sarah Jenkins", intensity: "high", spots: 1 }
        ],
        saturday: [
            { title: "Weekend Warrior HIIT", time: "09:00 AM - 10:30 AM", trainer: "Sarah Jenkins", intensity: "high", spots: 1 },
            { title: "Olympic Weightlifting", time: "11:00 AM - 12:30 PM", trainer: "Marcus Vance", intensity: "high", spots: 4 },
            { title: "Active Recovery", time: "02:00 PM - 03:00 PM", trainer: "David Choi", intensity: "low", spots: 20 }
        ],
        sunday: [
            { title: "Yoga & Mindfulness", time: "10:00 AM - 11:30 AM", trainer: "David Choi", intensity: "low", spots: 15 },
            { title: "Open Turf Conditioning", time: "12:00 PM - 02:00 PM", trainer: "Marcus Vance", intensity: "medium", spots: 25 },
            { title: "Mobility Mechanics", time: "04:00 PM - 05:00 PM", trainer: "David Choi", intensity: "low", spots: 12 }
        ]
    };

    const scheduleBody = document.getElementById('schedule-body');
    const dayTabs = document.querySelectorAll('.day-tab');

    function populateSchedule(day) {
        if (!scheduleBody) return;
        
        // Empty existing rows
        scheduleBody.innerHTML = '';
        
        const classes = classSchedule[day] || [];
        
        classes.forEach(cls => {
            const tr = document.createElement('tr');
            
            // Intensity classes
            const intensityClass = cls.intensity === 'high' ? 'intensity-high' : 
                                   cls.intensity === 'medium' ? 'intensity-medium' : 'intensity-low';
            
            // Spots warnings
            const spotsWarning = cls.spots <= 3 ? 'spots-warning' : '';
            const spotsText = cls.spots === 1 ? 'Only 1 spot left!' : `${cls.spots} spots left`;
            
            tr.innerHTML = `
                <td class="class-title-cell">${cls.title}</td>
                <td class="class-time">${cls.time}</td>
                <td class="class-trainer">${cls.trainer}</td>
                <td><span class="intensity-badge ${intensityClass}">${cls.intensity}</span></td>
                <td><span class="spots-left ${spotsWarning}"><i class="fa-solid fa-user-group"></i> <span class="spots-count">${spotsText}</span></span></td>
                <td><a href="#join-form" class="btn btn-table action-book" data-class="${cls.title}">BOOK SPOT</a></td>
            `;
            
            scheduleBody.appendChild(tr);
        });

        // Re-attach listeners to new table buttons
        attachTableBookingListeners();
    }

    // Day tabs switcher clicks
    dayTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            dayTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            populateSchedule(tab.getAttribute('data-day'));
        });
    });

    // Initialize with Monday
    populateSchedule('monday');

    // 4. ACTION INTERFACE ROUTING: DYNAMIC TIER AND SPOT BOOKING SELECTORS
    const selectTierDropdown = document.getElementById('selected-tier');

    // Select membership card CTA triggers
    document.querySelectorAll('.action-join').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const selectedTier = btn.getAttribute('data-tier');
            if (selectTierDropdown) {
                selectTierDropdown.value = selectedTier;
            }
        });
    });

    // Book spot table trigger handler
    function attachTableBookingListeners() {
        document.querySelectorAll('.action-book').forEach(btn => {
            btn.addEventListener('click', () => {
                const className = btn.getAttribute('data-class');
                // Pre-fill email signup focus or custom tier setting if relevant
                // For dynamic booking, we'll pre-fill the dropdown and scroll to form
                if (selectTierDropdown) {
                    // Preselect Forge Pro by default as it includes classes
                    selectTierDropdown.value = 'Forge Pro';
                }
            });
        });
    }

    // 5. MEMBERSHIP REGISTRATION FORM SUBMISSION
    const membershipForm = document.getElementById('membership-form');
    const formSuccessContainer = document.getElementById('form-success');
    const userDisplayName = document.getElementById('user-display-name');
    const userDisplayTier = document.getElementById('user-display-tier');

    if (membershipForm) {
        membershipForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const fullNameInput = document.getElementById('full-name');
            const emailInput = document.getElementById('email-address');
            
            if (fullNameInput && emailInput && selectTierDropdown) {
                const name = fullNameInput.value.trim();
                const tier = selectTierDropdown.value;
                
                // Show success container
                membershipForm.classList.add('hidden');
                formSuccessContainer.classList.remove('hidden');
                
                // Populate text fields
                userDisplayName.textContent = name;
                userDisplayTier.textContent = tier;
            }
        });
    }

    // 6. NEWSLETTER SUBSCRIPTION FORM SUBMISSION
    const newsletterForm = document.getElementById('newsletter-form');
    const newsletterSuccess = document.getElementById('newsletter-success');

    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const input = newsletterForm.querySelector('input');
            if (input) {
                input.value = '';
                newsletterSuccess.classList.remove('hidden');
                setTimeout(() => {
                    newsletterSuccess.classList.add('hidden');
                }, 4000);
            }
        });
    }

    // 7. SCROLL ENTRANCE INTERSECTING OBSERVER
    const animateElements = document.querySelectorAll('.animate-on-scroll');
    
    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                    observer.unobserve(entry.target); // trigger animation once
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px' // animate slightly before entering full viewport
        });
        
        animateElements.forEach(el => observer.observe(el));
    } else {
        // Fallback for older browsers
        animateElements.forEach(el => el.classList.add('revealed'));
    }
});
