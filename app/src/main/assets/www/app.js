const STORAGE_KEY = 'dietaryZ_entries';

document.addEventListener('DOMContentLoaded', function() {
    try {
        initializeDateTimeField();
        setupTabNavigation();
        setupFormSubmission();
        displayEntries();
    } catch (e) {
        console.error('Error initializing app:', e);
    }
});

function initializeDateTimeField() {
    try {
        const dateTimeField = document.getElementById('dateTime');
        if (dateTimeField) {
            const now = new Date();
            now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
            dateTimeField.value = now.toISOString().slice(0, 16);
        }
    } catch (e) {
        console.error('Error initializing datetime field:', e);
    }
}

function setupTabNavigation() {
    try {
        const tabButtons = document.querySelectorAll('.tab-btn');
        tabButtons.forEach(button => {
            button.addEventListener('click', function() {
                const tabName = this.getAttribute('data-tab');
                if (tabName) {
                    switchTab(tabName);
                }
            });
        });
    } catch (e) {
        console.error('Error setting up tab navigation:', e);
    }
}

function switchTab(tabName) {
    try {
        document.querySelectorAll('.tab-content').forEach(tab => {
            tab.classList.remove('active');
        });
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.classList.remove('active');
        });

        const tabElement = document.getElementById(tabName + '-tab');
        const btnElement = document.querySelector('[data-tab="' + tabName + '"]');

        if (tabElement) tabElement.classList.add('active');
        if (btnElement) btnElement.classList.add('active');

        if (tabName === 'entries') {
            displayEntries();
        }
    } catch (e) {
        console.error('Error switching tab:', e);
    }
}

function setupFormSubmission() {
    try {
        const form = document.getElementById('dietaryForm');
        if (form) {
            form.addEventListener('submit', function(e) {
                e.preventDefault();

                const entry = {
                    id: Date.now(),
                    foodName: document.getElementById('foodName').value,
                    foodGroup: document.getElementById('foodGroup').value,
                    dateTime: document.getElementById('dateTime').value,
                    mealType: document.getElementById('mealType').value || 'Not specified',
                    notes: document.getElementById('notes').value,
                    reporterName: document.getElementById('reporterName').value
                };

                saveEntry(entry);
                showSuccessMessage();
                form.reset();
                initializeDateTimeField();
            });
        }
    } catch (e) {
        console.error('Error setting up form submission:', e);
    }
}

function saveEntry(entry) {
    try {
        let entries = getEntries();
        entries.push(entry);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
    } catch (e) {
        console.error('Error saving entry:', e);
    }
}

function getEntries() {
    try {
        const stored = localStorage.getItem(STORAGE_KEY);
        return stored ? JSON.parse(stored) : [];
    } catch (e) {
        console.error('Error getting entries:', e);
        return [];
    }
}

function deleteEntry(id) {
    try {
        let entries = getEntries();
        entries = entries.filter(entry => entry.id !== id);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
        displayEntries();
    } catch (e) {
        console.error('Error deleting entry:', e);
    }
}

function showSuccessMessage() {
    try {
        const successMsg = document.getElementById('successMessage');
        if (successMsg) {
            successMsg.style.display = 'block';
            setTimeout(() => {
                successMsg.style.display = 'none';
            }, 3000);
        }
    } catch (e) {
        console.error('Error showing success message:', e);
    }
}

function displayEntries() {
    try {
        const entries = getEntries();
        const entriesList = document.getElementById('entriesList');

        if (!entriesList) return;

        if (entries.length === 0) {
            entriesList.innerHTML = '<p class="empty-state">No entries yet. Start by creating a new entry!</p>';
            return;
        }

        const sortedEntries = [...entries].reverse();
        entriesList.innerHTML = sortedEntries.map(entry => {
            try {
                const dateObj = new Date(entry.dateTime);
                const formattedDate = dateObj.toLocaleDateString();
                const formattedTime = dateObj.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

                return `
                    <div class="entry-card">
                        <div class="entry-header">
                            <div>
                                <span class="entry-title">${escapeHtml(entry.foodName)}</span>
                                <span class="entry-group">${escapeHtml(entry.foodGroup)}</span>
                            </div>
                        </div>
                        <div class="entry-details">
                            <div class="entry-detail-row">
                                <span class="entry-detail-label">Date & Time:</span> ${formattedDate} at ${formattedTime}
                            </div>
                            <div class="entry-detail-row">
                                <span class="entry-detail-label">Meal Type:</span> ${escapeHtml(entry.mealType)}
                            </div>
                            <div class="entry-detail-row">
                                <span class="entry-detail-label">Reporter:</span> ${escapeHtml(entry.reporterName)}
                            </div>
                            ${entry.notes ? `<div class="entry-detail-row"><span class="entry-detail-label">Notes:</span> ${escapeHtml(entry.notes)}</div>` : ''}
                        </div>
                        <div class="entry-actions">
                            <button class="btn btn-danger" onclick="deleteEntry(${entry.id})">Delete</button>
                        </div>
                    </div>
                `;
            } catch (e) {
                console.error('Error rendering entry:', e);
                return '';
            }
        }).join('');
    } catch (e) {
        console.error('Error displaying entries:', e);
    }
}

function escapeHtml(text) {
    try {
        if (!text) return '';
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    } catch (e) {
        console.error('Error escaping HTML:', e);
        return '';
    }
}
