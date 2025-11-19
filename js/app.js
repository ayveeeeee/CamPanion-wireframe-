document.addEventListener('DOMContentLoaded', () => {
    // --- Dummy Data ---
    // Activity feed for "What's happening" section
    const activityFeed = [
        {
            tag: 'Friends',
            title: 'Sam & Jordan are going to Campus Social Mixer',
            description: '2 of your study buddies just RSVP\'d. Want to join them?',
            buttonText: 'View event',
            buttonAction: 'scroll-to-events'
        },
        {
            tag: 'From your program',
            title: 'New UXD 201 study group posted',
            description: 'Study session this Friday for the Interaction Design midterm. 4 spots left.',
            buttonText: 'View details',
            buttonAction: 'scroll-to-classes'
        },
        {
            tag: 'Campus update',
            title: 'Photography Club is looking for new members',
            description: 'Weekly photo walks around campus every Saturday. Open to all skill levels.',
            buttonText: 'Learn more',
            buttonAction: 'scroll-to-campus-life'
        },
        {
            tag: 'Today',
            title: 'You have 2 classes and 1 event today',
            description: 'Next up: UXD 201 at 2:00 PM in Design Building, Room 301.',
            buttonText: 'Open calendar',
            buttonAction: 'scroll-to-calendar'
        }
    ];

    const classesToday = [
        {
            title: 'UXD 201 – Interaction Design',
            time: '9:00 AM - 10:30 AM',
            location: 'Design Building, Room 301',
            type: 'Lecture'
        },
        {
            title: 'CS 301 – Data Structures',
            time: '11:00 AM - 12:30 PM',
            location: 'Tech Building, Room 205',
            type: 'Lecture'
        },
        {
            title: 'UXD 201 – Lab Session',
            time: '2:00 PM - 4:00 PM',
            location: 'Design Building, Lab 2',
            type: 'Lab'
        }
    ];

    const upcomingEvents = [
        {
            title: 'Design Thinking Workshop',
            type: 'Workshop',
            description: 'Learn the fundamentals of design thinking and apply them to real-world problems.',
            date: 'Today',
            time: '2:00 PM - 4:00 PM',
            location: 'Innovation Lab, Room 205'
        },
        {
            title: 'Campus Social Mixer',
            type: 'Social',
            description: 'Meet new people and connect with students from different programs.',
            date: 'Tomorrow',
            time: '6:00 PM - 8:00 PM',
            location: 'Student Center, Main Hall'
        }
    ];

    const recommendedConnections = [
        {
            name: 'Morgan Taylor',
            initials: 'MT',
            sharedInterests: '3 shared interests'
        },
        {
            name: 'Casey Johnson',
            initials: 'CJ',
            sharedInterests: '2 shared interests'
        },
        {
            name: 'Taylor Lee',
            initials: 'TL',
            sharedInterests: '4 shared interests'
        }
    ];

    // --- DOM Elements ---
    const navItems = document.querySelectorAll('.nav-item[data-section]');
    const eventsContainer = document.getElementById('events-container');
    const upcomingEventsContainer = document.getElementById('upcoming-events-container');
    const classesContainerSidebar = document.getElementById('classes-container-sidebar');
    const recommendedConnectionsList = document.getElementById('recommended-connections-list');

    // --- Render Functions ---
    function renderActivityCard(activity) {
        const card = document.createElement('article');
        card.className = 'event-card';
        
        // Handle button click action
        let buttonClickHandler = () => {};
        if (activity.buttonAction === 'scroll-to-events') {
            buttonClickHandler = () => {
                const eventsSection = document.getElementById('upcoming-events');
                if (eventsSection) {
                    eventsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            };
        } else if (activity.buttonAction === 'scroll-to-classes') {
            buttonClickHandler = () => {
                const classesSection = document.getElementById('classes');
                if (classesSection) {
                    classesSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            };
        } else if (activity.buttonAction === 'scroll-to-campus-life') {
            buttonClickHandler = () => {
                const campusSection = document.getElementById('campus-life');
                if (campusSection) {
                    campusSection.style.display = 'block';
                    campusSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            };
        } else if (activity.buttonAction === 'scroll-to-calendar') {
            buttonClickHandler = () => {
                // Scroll to top for now, or could scroll to calendar section if it exists
                window.scrollTo({ top: 0, behavior: 'smooth' });
            };
        }
        
        card.innerHTML = `
            <span class="event-tag">${activity.tag}</span>
            <h3 class="event-title">${activity.title}</h3>
            <p class="event-description">${activity.description}</p>
            <button class="event-rsvp">${activity.buttonText}</button>
        `;
        
        // Add click handler to button
        const button = card.querySelector('.event-rsvp');
        if (button) {
            button.addEventListener('click', buttonClickHandler);
        }
        
        return card;
    }

    function renderEventCard(event) {
        const card = document.createElement('article');
        card.className = 'event-card';
        card.innerHTML = `
            <span class="event-tag">${event.type}</span>
            <h3 class="event-title">${event.title}</h3>
            <p class="event-description">${event.description}</p>
            <div class="event-details">
                <p>${event.date} • ${event.time}</p>
                <p>📍 ${event.location}</p>
            </div>
            <button class="event-rsvp">RSVP</button>
        `;
        return card;
    }

    function renderClassCard(classItem) {
        const card = document.createElement('article');
        card.className = 'class-card';
        card.innerHTML = `
            <div class="class-info">
                <h3 class="class-name">${classItem.title}</h3>
                <p class="class-time-location">🕐 ${classItem.time}</p>
                <p class="class-time-location">📍 ${classItem.location}</p>
                <span class="class-tag">${classItem.type}</span>
            </div>
        `;
        return card;
    }

    function renderUpcomingEventCard(event) {
        // Use the same event card style as the main events
        const card = document.createElement('article');
        card.className = 'event-card';
        card.innerHTML = `
            <span class="event-tag">${event.type}</span>
            <h3 class="event-title">${event.title}</h3>
            <p class="event-description">${event.description}</p>
            <div class="event-details">
                <p>${event.date} • ${event.time}</p>
                <p>📍 ${event.location}</p>
            </div>
            <button class="event-rsvp">RSVP</button>
        `;
        return card;
    }

    function renderClassItemSidebar(classItem) {
        // Compact version for sidebar
        const item = document.createElement('li');
        item.className = 'class-item-sidebar';
        item.innerHTML = `
            <div class="class-item-content">
                <h4 class="class-name-sidebar">${classItem.title}</h4>
                <p class="class-time-location-sidebar">🕐 ${classItem.time}</p>
                <p class="class-time-location-sidebar">📍 ${classItem.location}</p>
                <span class="class-tag-sidebar">${classItem.type}</span>
            </div>
        `;
        return item;
    }

    function renderRecommendedConnection(connection) {
        const item = document.createElement('li');
        item.className = 'recommended-connection-item';
        item.innerHTML = `
            <div class="connection-avatar">${connection.initials}</div>
            <div class="connection-info">
                <h4 class="connection-name">${connection.name}</h4>
                <p class="connection-interests">${connection.sharedInterests}</p>
            </div>
            <button class="connection-button" data-connection-id="${connection.name}">Connect</button>
        `;
        
        // Add click handler for Connect button
        const connectButton = item.querySelector('.connection-button');
        connectButton.addEventListener('click', function() {
            if (!this.classList.contains('connection-button--pending')) {
                this.textContent = 'Pending';
                this.classList.add('connection-button--pending');
                this.disabled = true;
            }
        });
        
        return item;
    }

    // --- Render All Data ---
    function renderAll() {
        // Render activity feed in "What's happening" section
        eventsContainer.innerHTML = '';
        activityFeed.forEach(activity => {
            eventsContainer.appendChild(renderActivityCard(activity));
        });

        // Render upcoming events in the center column (main content)
        upcomingEventsContainer.innerHTML = '';
        upcomingEvents.forEach(event => {
            upcomingEventsContainer.appendChild(renderUpcomingEventCard(event));
        });

        // Render classes in the sidebar (compact version)
        classesContainerSidebar.innerHTML = '';
        classesToday.forEach(classItem => {
            classesContainerSidebar.appendChild(renderClassItemSidebar(classItem));
        });

        // Render recommended connections
        recommendedConnectionsList.innerHTML = '';
        recommendedConnections.forEach(connection => {
            recommendedConnectionsList.appendChild(renderRecommendedConnection(connection));
        });
    }

    // --- Navigation Smooth Scrolling ---
    function handleNavClick(e) {
        e.preventDefault();
        const sectionId = e.currentTarget.getAttribute('data-section');
        
        // Handle special cases
        if (sectionId === 'settings') {
            // Settings doesn't have a corresponding section, just update active state
            setActiveNavItem(e.currentTarget);
            return;
        }

        if (sectionId === 'logout') {
            // Redirect to sign-up page (index.html)
            window.location.href = 'index.html';
            return;
        }

        // Handle dashboard/home - scroll to top
        if (sectionId === 'dashboard') {
            window.scrollTo({ top: 0, behavior: 'smooth' });
            setActiveNavItem(e.currentTarget);
            return;
        }

        // Find the target section
        const targetSection = document.getElementById(sectionId);
        if (targetSection) {
            // Show the section if it was hidden
            if (targetSection.style.display === 'none') {
                targetSection.style.display = 'block';
            }
            targetSection.scrollIntoView({ 
                behavior: 'smooth',
                block: 'start'
            });
        } else {
            // If section doesn't exist, show placeholder message
            showPlaceholderSection(sectionId);
        }

        // Update active nav item
        setActiveNavItem(e.currentTarget);
    }

    // --- Show Placeholder Section ---
    function showPlaceholderSection(sectionId) {
        // Create or show placeholder section
        let placeholder = document.getElementById(`${sectionId}-placeholder`);
        if (!placeholder) {
            placeholder = document.createElement('section');
            placeholder.id = `${sectionId}-placeholder`;
            placeholder.className = 'content-section';
            placeholder.innerHTML = `
                <h2 class="section-title">${getSectionTitle(sectionId)}</h2>
                <div class="coming-soon-message">
                    <p>${getSectionTitle(sectionId)} page coming soon</p>
                </div>
            `;
            // Insert before the last section or at the end of main-column
            const mainColumn = document.querySelector('.main-column');
            const lastSection = mainColumn.querySelector('.content-section:last-of-type');
            if (lastSection) {
                mainColumn.insertBefore(placeholder, lastSection.nextSibling);
            } else {
                mainColumn.appendChild(placeholder);
            }
        }
        placeholder.style.display = 'block';
        placeholder.scrollIntoView({ 
            behavior: 'smooth',
            block: 'start'
        });
    }

    // --- Get Section Title ---
    function getSectionTitle(sectionId) {
        const titles = {
            'connections': 'Connections',
            'events': 'Events',
            'classes': 'Classes',
            'campus-life': 'Campus life',
            'calendar': 'Calendar'
        };
        return titles[sectionId] || sectionId;
    }

    // --- Active Nav State Management ---
    function setActiveNavItem(activeItem) {
        // Remove active class from all nav items
        navItems.forEach(item => {
            item.classList.remove('nav-item--active');
        });
        
        // Add active class to clicked item
        activeItem.classList.add('nav-item--active');
    }

    // --- Event Listeners ---
    navItems.forEach(item => {
        item.addEventListener('click', handleNavClick);
    });

    // --- Update Greeting with Display Name ---
    function updateGreeting() {
        const greetingElement = document.getElementById('greeting');
        if (greetingElement) {
            const displayName = localStorage.getItem('camPanionDisplayName');
            if (displayName) {
                greetingElement.textContent = `Good morning, ${displayName} 👋`;
            } else {
                greetingElement.textContent = 'Good morning, student 👋';
            }
        }
    }

    // --- Initialize ---
    renderAll();
    updateGreeting();
});
