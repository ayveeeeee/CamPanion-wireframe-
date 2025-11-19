document.addEventListener('DOMContentLoaded', () => {
    console.log('CamPanion account setup loaded');

    // --- Constants ---
    const MIN_INTERESTS = 3;

    // --- DOM Elements ---
    const setupForm = document.getElementById('setupForm');
    const continueBtn = document.getElementById('continueBtn');
    const setupCard = document.getElementById('setupCard');

    // Required fields
    const displayName = document.getElementById('displayName');
    const program = document.getElementById('program');
    
    // Error elements
    const displayNameError = document.getElementById('displayNameError');
    const programError = document.getElementById('programError');
    const yearError = document.getElementById('yearError');
    const interestsError = document.getElementById('interestsError');

    // Chip groups
    const pronounsGroup = document.getElementById('pronounsGroup');
    const yearGroup = document.getElementById('yearGroup');
    const campusGroup = document.getElementById('campusGroup');
    const interestsGroup = document.getElementById('interestsGroup');
    const goalsGroup = document.getElementById('goalsGroup');
    const whoToMeetGroup = document.getElementById('whoToMeetGroup');
    const socialComfortGroup = document.getElementById('socialComfortGroup');
    const timePreferencesGroup = document.getElementById('timePreferencesGroup');

    // Other input containers
    const pronounsOtherContainer = document.getElementById('pronounsOtherContainer');
    const interestsOtherContainer = document.getElementById('interestsOtherContainer');
    const pronounsOther = document.getElementById('pronounsOther');
    const interestsOther = document.getElementById('interestsOther');

    // --- State ---
    let selectedPronouns = null;
    let selectedYear = null;
    let selectedCampus = null;
    let selectedInterests = [];
    let selectedGoals = [];
    let selectedWhoToMeet = [];
    let selectedSocialComfort = null;
    let selectedTimePreferences = [];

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
                        if (isOther) {
                            onSelect(value, false, null);
                        } else {
                            onSelect(value, false);
                        }
                    } else {
                        chip.classList.add('chip-selected');
                        if (isOther) {
                            onSelect(value, true, null);
                        } else {
                            onSelect(value, true);
                        }
                    }
                } else {
                    // Single select - remove all selections first
                    chips.forEach(c => c.classList.remove('chip-selected'));
                    chip.classList.add('chip-selected');
                    
                    if (isOther) {
                        onSelect(value, true, null);
                    } else {
                        onSelect(value, true);
                    }
                }
            });
        });
    }

    // --- Setup Chip Groups ---
    setupChipGroup(pronounsGroup, false, (value, isSelected) => {
        selectedPronouns = isSelected ? value : null;
        if (value === 'other' && isSelected) {
            pronounsOtherContainer.style.display = 'block';
        } else {
            pronounsOtherContainer.style.display = 'none';
            pronounsOther.value = '';
        }
        validateForm();
    });

    setupChipGroup(yearGroup, false, (value, isSelected) => {
        selectedYear = isSelected ? value : null;
        validateForm();
    });

    setupChipGroup(campusGroup, false, (value, isSelected) => {
        selectedCampus = isSelected ? value : null;
    });

    setupChipGroup(interestsGroup, true, (value, isSelected) => {
        if (value === 'other' && isSelected) {
            interestsOtherContainer.style.display = 'block';
        } else if (value === 'other' && !isSelected) {
            interestsOtherContainer.style.display = 'none';
            interestsOther.value = '';
        }

        if (isSelected) {
            if (!selectedInterests.includes(value)) {
                selectedInterests.push(value);
            }
        } else {
            selectedInterests = selectedInterests.filter(v => v !== value);
        }
        validateForm();
    });

    setupChipGroup(goalsGroup, true, (value, isSelected) => {
        if (isSelected) {
            if (!selectedGoals.includes(value)) {
                selectedGoals.push(value);
            }
        } else {
            selectedGoals = selectedGoals.filter(v => v !== value);
        }
    });

    setupChipGroup(whoToMeetGroup, true, (value, isSelected) => {
        if (isSelected) {
            if (!selectedWhoToMeet.includes(value)) {
                selectedWhoToMeet.push(value);
            }
        } else {
            selectedWhoToMeet = selectedWhoToMeet.filter(v => v !== value);
        }
    });

    setupChipGroup(socialComfortGroup, false, (value, isSelected) => {
        selectedSocialComfort = isSelected ? value : null;
    });

    setupChipGroup(timePreferencesGroup, true, (value, isSelected) => {
        if (isSelected) {
            if (!selectedTimePreferences.includes(value)) {
                selectedTimePreferences.push(value);
            }
        } else {
            selectedTimePreferences = selectedTimePreferences.filter(v => v !== value);
        }
    });

    // --- Input Listeners ---
    displayName.addEventListener('input', validateForm);
    program.addEventListener('input', validateForm);
    pronounsOther.addEventListener('input', () => {
        if (pronounsOther.value.trim()) {
            selectedPronouns = pronounsOther.value.trim();
        }
    });
    interestsOther.addEventListener('input', () => {
        if (interestsOther.value.trim()) {
            const otherIndex = selectedInterests.indexOf('other');
            if (otherIndex === -1) {
                selectedInterests.push('other');
                // Also visually select the "other" chip and show container
                const otherChip = interestsGroup.querySelector('.chip[data-value="other"]');
                if (otherChip) {
                    otherChip.classList.add('chip-selected');
                    interestsOtherContainer.style.display = 'block';
                }
            }
        } else {
            // Only remove "other" if chip is not manually selected
            const otherChip = interestsGroup.querySelector('.chip[data-value="other"]');
            if (otherChip && !otherChip.classList.contains('chip-selected')) {
                selectedInterests = selectedInterests.filter(v => v !== 'other');
            }
        }
        validateForm();
    });

    // Show container when focusing on "other" input (in case user navigates there directly)
    interestsOther.addEventListener('focus', () => {
        interestsOtherContainer.style.display = 'block';
    });

    // --- Validation ---
    function clearErrors() {
        displayNameError.textContent = '';
        programError.textContent = '';
        yearError.textContent = '';
        interestsError.textContent = '';
    }

    function validateForm() {
        clearErrors();
        let isValid = true;

        // Validate display name
        if (!displayName.value.trim()) {
            displayNameError.textContent = 'Please enter your display name.';
            isValid = false;
        }

        // Validate program
        if (!program.value.trim()) {
            programError.textContent = 'Please enter your program or major.';
            isValid = false;
        }

        // Validate year
        if (!selectedYear) {
            yearError.textContent = 'Please select your year of study.';
            isValid = false;
        }

        // Validate interests (at least MIN_INTERESTS)
        let totalInterests = selectedInterests.length;
        // If "other" is selected and has text, count it as an interest
        if (selectedInterests.includes('other') && interestsOther.value.trim()) {
            // Already counted in selectedInterests
        } else if (selectedInterests.includes('other') && !interestsOther.value.trim()) {
            // "other" is selected but no text, don't count it
            totalInterests -= 1;
        }
        
        if (totalInterests < MIN_INTERESTS) {
            interestsError.textContent = `Please choose at least ${MIN_INTERESTS} interests.`;
            isValid = false;
        }

        // Update continue button state
        continueBtn.disabled = !isValid;

        return isValid;
    }

    // --- Form Submission ---
    setupForm.addEventListener('submit', (e) => {
        e.preventDefault();

        if (!validateForm()) {
            return;
        }

        // Store all profile data in localStorage
        const displayNameValue = displayName.value.trim();
        if (displayNameValue) {
            localStorage.setItem('camPanionDisplayName', displayNameValue);
        }
        
        const programValue = program.value.trim();
        if (programValue) {
            localStorage.setItem('camPanionProgram', programValue);
        }
        
        if (selectedYear) {
            localStorage.setItem('camPanionYear', selectedYear);
        }
        
        if (selectedCampus) {
            localStorage.setItem('camPanionCampus', selectedCampus);
        }
        
        if (selectedPronouns) {
            localStorage.setItem('camPanionPronouns', selectedPronouns);
            if (selectedPronouns === 'other' && pronounsOther.value.trim()) {
                localStorage.setItem('camPanionPronounsOther', pronounsOther.value.trim());
            }
        }
        
        // Store preferences
        if (selectedSocialComfort) {
            localStorage.setItem('camPanionSocialComfort', selectedSocialComfort);
        }
        localStorage.setItem('camPanionEventTiming', JSON.stringify(selectedTimePreferences));
        localStorage.setItem('camPanionGoals', JSON.stringify(selectedGoals));

        // If all valid, animate and redirect
        gsap.to(setupCard, {
            duration: 0.6,
            opacity: 0,
            x: -40,
            ease: 'power2.inOut',
            onComplete: () => {
                window.location.href = 'dashboard.html';
            }
        });
    });

    // --- Initial Validation ---
    validateForm();
});

