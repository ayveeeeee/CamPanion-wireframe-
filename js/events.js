document.addEventListener('DOMContentLoaded', () => {
    console.log('CamPanion events page loaded');

    // --- Event Data ---
    const allEvents = [
        {
            id: 1,
            title: 'Design Thinking Workshop',
            type: 'Workshop',
            description: 'Learn the fundamentals of design thinking and apply them to real-world problems. Perfect for students interested in UX and product design.',
            date: 'Today',
            time: '2:00 PM – 4:00 PM',
            location: 'Innovation Lab, Room 205',
            tags: ['UX & Design', 'Beginner friendly', 'Networking'],
            filterType: 'workshops'
        },
        {
            id: 2,
            title: 'Campus Social Mixer',
            type: 'Social',
            description: 'Meet new people and connect with students from different programs. Great way to expand your network and make friends.',
            date: 'Tomorrow',
            time: '6:00 PM – 8:00 PM',
            location: 'Student Center, Main Hall',
            tags: ['Networking', 'Social'],
            filterType: 'social'
        },
        {
            id: 3,
            title: 'Study Group: Data Structures',
            type: 'Study Group',
            description: 'Collaborative study session for CS 301. Bring your questions and work through practice problems together.',
            date: 'Friday',
            time: '3:00 PM – 5:00 PM',
            location: 'Library, Study Room 3B',
            tags: ['Academic', 'Study'],
            filterType: 'study-sessions'
        },
        {
            id: 4,
            title: 'Photography Club Meeting',
            type: 'Clubs & Societies',
            description: 'Monthly meeting with guest speaker on street photography techniques. Open to all skill levels.',
            date: 'Saturday',
            time: '10:00 AM – 12:00 PM',
            location: 'Arts Building, Room 101',
            tags: ['Creative', 'Photography'],
            filterType: 'workshops'
        },
        {
            id: 5,
            title: 'Career Networking Night',
            type: 'Social',
            description: 'Connect with alumni and industry professionals. Learn about career paths and internship opportunities.',
            date: 'Next Tuesday',
            time: '5:00 PM – 7:00 PM',
            location: 'Business Building, Auditorium',
            tags: ['Networking', 'Career'],
            filterType: 'social'
        }
    ];

    // --- DOM Elements ---
    const eventsList = document.getElementById('events-list');
    const filterPills = document.querySelectorAll('.filter-pill');
    let currentFilter = 'all';
    const ticketStates = {}; // Track ticket state for each event

    // --- Render Event Card ---
    function renderEventCard(event) {
        const card = document.createElement('article');
        card.className = 'event-card-detailed';
        card.setAttribute('data-event-id', event.id);
        card.setAttribute('data-filter-type', event.filterType);

        const ticketState = ticketStates[event.id] || 'available';
        const ticketText = ticketState === 'saved' ? 'TICKET SAVED' : 'GET TICKET';
        const ticketClass = ticketState === 'saved' ? 'ticket-strip--saved' : '';

        card.innerHTML = `
            <div class="event-card-image">
                <div class="event-image-placeholder"></div>
            </div>
            <div class="event-card-details">
                <span class="event-type-tag">${event.type}</span>
                <h3 class="event-card-title">${event.title}</h3>
                <p class="event-card-description">${event.description}</p>
                <div class="event-meta">
                    <p class="event-meta-item">${event.date} • ${event.time}</p>
                    <p class="event-meta-item">📍 ${event.location}</p>
                </div>
                <div class="event-tags">
                    ${event.tags.map(tag => `<span class="event-tag-small">${tag}</span>`).join('')}
                </div>
                <button class="event-view-button">View details</button>
            </div>
            <div class="event-card-ticket">
                <button class="ticket-strip ${ticketClass}" data-event-id="${event.id}">
                    <span class="ticket-text">${ticketText}</span>
                </button>
            </div>
        `;

        // Add click handler for ticket strip
        const ticketStrip = card.querySelector('.ticket-strip');
        ticketStrip.addEventListener('click', () => {
            toggleTicketState(event.id, ticketStrip);
        });

        return card;
    }

    // --- Toggle Ticket State ---
    function toggleTicketState(eventId, ticketElement) {
        const currentState = ticketStates[eventId] || 'available';
        const newState = currentState === 'available' ? 'saved' : 'available';
        
        ticketStates[eventId] = newState;
        
        if (newState === 'saved') {
            ticketElement.classList.add('ticket-strip--saved');
            ticketElement.querySelector('.ticket-text').textContent = 'TICKET SAVED';
        } else {
            ticketElement.classList.remove('ticket-strip--saved');
            ticketElement.querySelector('.ticket-text').textContent = 'GET TICKET';
        }
    }

    // --- Filter Events ---
    function filterEvents(filterType) {
        currentFilter = filterType;
        
        // Update filter pill active states
        filterPills.forEach(pill => {
            if (pill.getAttribute('data-filter') === filterType) {
                pill.classList.add('filter-pill--active');
            } else {
                pill.classList.remove('filter-pill--active');
            }
        });

        // Filter and render events
        let filteredEvents = allEvents;
        
        if (filterType === 'today') {
            filteredEvents = allEvents.filter(e => e.date === 'Today');
        } else if (filterType === 'this-week') {
            filteredEvents = allEvents.filter(e => 
                e.date === 'Today' || 
                e.date === 'Tomorrow' || 
                e.date === 'Friday' || 
                e.date === 'Saturday'
            );
        } else if (filterType !== 'all') {
            filteredEvents = allEvents.filter(e => e.filterType === filterType);
        }

        // Render filtered events
        eventsList.innerHTML = '';
        filteredEvents.forEach(event => {
            eventsList.appendChild(renderEventCard(event));
        });
    }

    // --- Filter Click Handlers ---
    filterPills.forEach(pill => {
        pill.addEventListener('click', () => {
            const filterType = pill.getAttribute('data-filter');
            filterEvents(filterType);
        });
    });

    // --- Initial Render ---
    filterEvents('all');
});

