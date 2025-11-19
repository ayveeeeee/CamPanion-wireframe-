document.addEventListener('DOMContentLoaded', () => {
    console.log('CamPanion settings loaded');

    // --- DOM Elements ---
    const settingsNavItems = document.querySelectorAll('.settings-nav-item');
    const settingsPanels = document.querySelectorAll('.settings-panel');
    const successMessage = document.getElementById('settings-success-message');
    const successText = document.getElementById('success-text');

    // Profile form elements
    const profileForm = document.getElementById('profileForm');
    const profileDisplayName = document.getElementById('profileDisplayName');
    const profileProgram = document.getElementById('profileProgram');
    const profilePronounsGroup = document.getElementById('profilePronounsGroup');
    const profilePronounsOtherContainer = document.getElementById('profilePronounsOtherContainer');
    const profilePronounsOther = document.getElementById('profilePronounsOther');
    const profileYearGroup = document.getElementById('profileYearGroup');
    const profileCampusGroup = document.getElementById('profileCampusGroup');

    // Preferences form elements
    const preferencesForm = document.getElementById('preferencesForm');
    const preferencesSocialComfortGroup = document.getElementById('preferencesSocialComfortGroup');
    const preferencesEventTimingGroup = document.getElementById('preferencesEventTimingGroup');
    const preferencesGoalsGroup = document.getElementById('preferencesGoalsGroup');

    // --- State ---
    let selectedProfilePronouns = null;
    let selectedProfileYear = null;
    let selectedProfileCampus = null;
    let selectedPreferencesSocialComfort = null;
    let selectedPreferencesEventTiming = [];
    let selectedPreferencesGoals = [];

    // --- Load saved data from localStorage ---
    function loadSavedData() {
        // Load profile data
        const savedDisplayName = localStorage.getItem('camPanionDisplayName');
        const savedProgram = localStorage.getItem('camPanionProgram');
        const savedPronouns = localStorage.getItem('camPanionPronouns');
        const savedYear = localStorage.getItem('camPanionYear');
        const savedCampus = localStorage.getItem('camPanionCampus');

        if (savedDisplayName) profileDisplayName.value = savedDisplayName;
        if (savedProgram) profileProgram.value = savedProgram;
        if (savedPronouns) {
            selectedProfilePronouns = savedPronouns;
            if (savedPronouns !== 'other') {
                const chip = profilePronounsGroup.querySelector(`.chip[data-value="${savedPronouns}"]`);
                if (chip) chip.classList.add('chip-selected');
            } else {
                const chip = profilePronounsGroup.querySelector('.chip[data-value="other"]');
                if (chip) {
                    chip.classList.add('chip-selected');
                    profilePronounsOtherContainer.style.display = 'block';
                    const savedPronounsOther = localStorage.getItem('camPanionPronounsOther');
                    if (savedPronounsOther) profilePronounsOther.value = savedPronounsOther;
                }
            }
        }
        if (savedYear) {
            selectedProfileYear = savedYear;
            const chip = profileYearGroup.querySelector(`.chip[data-value="${savedYear}"]`);
            if (chip) chip.classList.add('chip-selected');
        }
        if (savedCampus) {
            selectedProfileCampus = savedCampus;
            const chip = profileCampusGroup.querySelector(`.chip[data-value="${savedCampus}"]`);
            if (chip) chip.classList.add('chip-selected');
        }

        // Load preferences
        const savedSocialComfort = localStorage.getItem('camPanionSocialComfort');
        const savedEventTiming = JSON.parse(localStorage.getItem('camPanionEventTiming') || '[]');
        const savedGoals = JSON.parse(localStorage.getItem('camPanionGoals') || '[]');

        if (savedSocialComfort) {
            selectedPreferencesSocialComfort = savedSocialComfort;
            const chip = preferencesSocialComfortGroup.querySelector(`.chip[data-value="${savedSocialComfort}"]`);
            if (chip) chip.classList.add('chip-selected');
        }
        if (savedEventTiming.length > 0) {
            selectedPreferencesEventTiming = savedEventTiming;
            savedEventTiming.forEach(value => {
                const chip = preferencesEventTimingGroup.querySelector(`.chip[data-value="${value}"]`);
                if (chip) chip.classList.add('chip-selected');
            });
        }
        if (savedGoals.length > 0) {
            selectedPreferencesGoals = savedGoals;
            savedGoals.forEach(value => {
                const chip = preferencesGoalsGroup.querySelector(`.chip[data-value="${value}"]`);
                if (chip) chip.classList.add('chip-selected');
            });
        }
    }

    // --- Settings Navigation ---
    function switchSettingsCategory(category) {
        // Hide all panels
        settingsPanels.forEach(panel => {
            panel.style.display = 'none';
        });

        // Show selected panel
        const targetPanel = document.getElementById(`${category}-settings`);
        if (targetPanel) {
            targetPanel.style.display = 'block';
        }

        // Update nav active state
        settingsNavItems.forEach(item => {
            item.classList.remove('settings-nav-item--active');
        });
        const activeNavItem = document.querySelector(`.settings-nav-item[data-category="${category}"]`);
        if (activeNavItem) {
            activeNavItem.classList.add('settings-nav-item--active');
        }
    }

    settingsNavItems.forEach(item => {
        item.addEventListener('click', () => {
            const category = item.getAttribute('data-category');
            switchSettingsCategory(category);
        });
    });

    // --- Chip Selection Logic ---
    function setupChipGroup(groupElement, isMultiSelect, onSelect) {
        const chips = groupElement.querySelectorAll('.chip');
        
        chips.forEach(chip => {
            chip.addEventListener('click', (e) => {
                e.preventDefault();
                const value = chip.getAttribute('data-value');
                const isOther = chip.classList.contains('chip-other');

                if (isMultiSelect) {
                    // Toggle selection
                    if (chip.classList.contains('chip-selected')) {
                        chip.classList.remove('chip-selected');
                        onSelect(value, false);
                    } else {
                        chip.classList.add('chip-selected');
                        onSelect(value, true);
                    }
                } else {
                    // Single select - remove all selections first
                    chips.forEach(c => c.classList.remove('chip-selected'));
                    chip.classList.add('chip-selected');
                    onSelect(value, true);
                }

                if (isOther && chip.classList.contains('chip-selected')) {
                    const container = groupElement.parentElement.querySelector('.other-input-container');
                    if (container) container.style.display = 'block';
                } else if (isOther && !chip.classList.contains('chip-selected')) {
                    const container = groupElement.parentElement.querySelector('.other-input-container');
                    if (container) {
                        container.style.display = 'none';
                        const input = container.querySelector('input');
                        if (input) input.value = '';
                    }
                }
            });
        });
    }

    // --- Setup Profile Chips ---
    setupChipGroup(profilePronounsGroup, false, (value, isSelected) => {
        selectedProfilePronouns = isSelected ? value : null;
    });

    setupChipGroup(profileYearGroup, false, (value, isSelected) => {
        selectedProfileYear = isSelected ? value : null;
    });

    setupChipGroup(profileCampusGroup, false, (value, isSelected) => {
        selectedProfileCampus = isSelected ? value : null;
    });

    // --- Setup Preferences Chips ---
    setupChipGroup(preferencesSocialComfortGroup, false, (value, isSelected) => {
        selectedPreferencesSocialComfort = isSelected ? value : null;
    });

    setupChipGroup(preferencesEventTimingGroup, true, (value, isSelected) => {
        if (isSelected) {
            if (!selectedPreferencesEventTiming.includes(value)) {
                selectedPreferencesEventTiming.push(value);
            }
        } else {
            selectedPreferencesEventTiming = selectedPreferencesEventTiming.filter(v => v !== value);
        }
    });

    setupChipGroup(preferencesGoalsGroup, true, (value, isSelected) => {
        if (isSelected) {
            if (!selectedPreferencesGoals.includes(value)) {
                selectedPreferencesGoals.push(value);
            }
        } else {
            selectedPreferencesGoals = selectedPreferencesGoals.filter(v => v !== value);
        }
    });

    // --- Show Success Message ---
    function showSuccessMessage(message) {
        successText.textContent = message;
        successMessage.style.display = 'block';
        setTimeout(() => {
            successMessage.style.display = 'none';
        }, 3000);
    }

    // --- Profile Form Submission ---
    profileForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Save to localStorage
        const displayName = profileDisplayName.value.trim();
        if (displayName) {
            localStorage.setItem('camPanionDisplayName', displayName);
        }
        if (profileProgram.value.trim()) {
            localStorage.setItem('camPanionProgram', profileProgram.value.trim());
        }
        if (selectedProfilePronouns) {
            localStorage.setItem('camPanionPronouns', selectedProfilePronouns);
            if (selectedProfilePronouns === 'other' && profilePronounsOther.value.trim()) {
                localStorage.setItem('camPanionPronounsOther', profilePronounsOther.value.trim());
            }
        }
        if (selectedProfileYear) {
            localStorage.setItem('camPanionYear', selectedProfileYear);
        }
        if (selectedProfileCampus) {
            localStorage.setItem('camPanionCampus', selectedProfileCampus);
        }

        showSuccessMessage('Profile updated');
    });

    // --- Preferences Form Submission ---
    preferencesForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Save to localStorage
        if (selectedPreferencesSocialComfort) {
            localStorage.setItem('camPanionSocialComfort', selectedPreferencesSocialComfort);
        }
        localStorage.setItem('camPanionEventTiming', JSON.stringify(selectedPreferencesEventTiming));
        localStorage.setItem('camPanionGoals', JSON.stringify(selectedPreferencesGoals));

        showSuccessMessage('Preferences saved');
    });

    // --- Load saved data on page load ---
    loadSavedData();
});

