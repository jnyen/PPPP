// --- Utility Functions ---
function calculateAge(dobString) {
    if (!dobString) return null;
    const today = new Date();
    const birthDate = new Date(dobString);
    let age = today.getFullYear() - birthDate.getFullYear();
    const m = today.getMonth() - birthDate.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
        age--;
    }
    return age;
}

function calculateStats(data) {
    if (!Array.isArray(data) || data.length === 0) {
        return { min: 0, mean: 0, median: 0, mode: 0, stdDev: 0, max: 0 };
    }

    const sortedData = [...data].sort((a, b) => a - b);
    const min = sortedData[0];
    const max = sortedData[sortedData.length - 1];

    const sum = sortedData.reduce((acc, val) => acc + val, 0);
    const mean = sum / sortedData.length;

    const mid = Math.floor(sortedData.length / 2);
    const median = sortedData.length % 2 === 0 ? (sortedData[mid - 1] + sortedData[mid]) / 2 : sortedData[mid];

    const modeMap = {};
    let maxCount = 0;
    let modeArray = [];
    for (let i = 0; i < sortedData.length; i++) {
        const elm = sortedData[i];
        modeMap[elm] = (modeMap[elm] || 0) + 1;
        if (modeMap[elm] > maxCount) {
            maxCount = modeMap[elm];
            modeArray = [elm];
        } else if (modeMap[elm] === maxCount) {
            modeArray.push(elm);
        }
    }
    let mode = 'N/A';
    if (Object.keys(modeMap).length !== sortedData.length) { // Check if there's a repetitive mode
        mode = modeArray[0]; // If multiple modes, just take the first one
    }

    const variance = sortedData.reduce((acc, val) => acc + Math.pow(val - mean, 2), 0) / sortedData.length;
    const stdDev = Math.sqrt(variance);

    return {
        min: min.toFixed(0),
        mean: mean.toFixed(1),
        median: median.toFixed(1),
        mode: mode !== 'N/A' ? parseFloat(mode).toFixed(0) : 'N/A',
        stdDev: stdDev.toFixed(1),
        max: max.toFixed(0)
    };
}

function populateDropdown(selectElement, optionsArray, selectedValue = null, includeSelectOption = true) {
    selectElement.innerHTML = '';
    if (includeSelectOption) {
        const defaultOption = document.createElement('option');
        defaultOption.value = '';
        defaultOption.textContent = `Select ${selectElement.previousElementSibling?.textContent.replace(':', '') || 'Option'}`;
        selectElement.appendChild(defaultOption);
    }

    optionsArray.forEach(optionText => {
        const option = document.createElement('option');
        option.value = optionText;
        option.textContent = optionText;
        if (selectedValue && selectedValue === optionText) {
            option.selected = true;
        }
        selectElement.appendChild(option);
    });

    if (selectElement.tagName === 'DATALIST') {
        // No need to set selected for datalist options, it's just suggestions
    }
}


// --- Sidebar & Tab Logic ---
document.addEventListener('DOMContentLoaded', () => {
    const sidebar = document.getElementById('sidebar');
    const content = document.getElementById('content');
    const sidebarCollapse = document.getElementById('sidebarCollapse');
    const navLinks = document.querySelectorAll('.sidebar ul li a');
    const tabPanes = document.querySelectorAll('.tab-pane');
    const currentSectionTitle = document.getElementById('currentSectionTitle');

    sidebarCollapse.addEventListener('click', () => {
        sidebar.classList.toggle('collapsed');
        content.classList.toggle('collapsed');
    });

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const dataTab = this.dataset.tab;
            if (dataTab) {
                e.preventDefault();

                navLinks.forEach(nav => nav.classList.remove('active'));
                this.classList.add('active');

                document.querySelectorAll('.collapse-menu.show').forEach(menu => {
                    if (menu.id !== this.closest('.collapse-menu')?.id) {
                        new bootstrap.Collapse(menu, { toggle: false }).hide();
                    }
                });

                let parentCollapse = this.closest('.collapse-menu');
                if (parentCollapse) {
                    new bootstrap.Collapse(parentCollapse, { toggle: false }).show();
                    let parentSectionLi = parentCollapse.closest('li[data-section]');
                    document.querySelectorAll('.sidebar ul.components > li').forEach(li => li.classList.remove('active'));
                    if (parentSectionLi) {
                        parentSectionLi.classList.add('active');
                    }
                }

                tabPanes.forEach(pane => pane.classList.remove('show', 'active'));

                const targetTabId = dataTab + '-tab';
                const targetTab = document.getElementById(targetTabId);
                if (targetTab) {
                    targetTab.classList.add('show', 'active');
                    // Trigger specific load functions for each tab
                    if (dataTab === 'overview') {
                        fetchAndDisplayDashboardData();
                    } else if (dataTab === 'user-directory') {
                        fetchAndDisplayUserDirectory();
                        document.getElementById('edit-user-form-section').style.display = 'none'; // Hide edit form
                    } else if (dataTab === 'add-new-user') {
                        resetAddNewUserForm(); // Clear and prepare form
                        setupAssociateIdField(); // Setup based on initial role selection
                    } else if (dataTab === 'password-reset') {
                        populateUsernamesForPasswordReset();
                    } else if (dataTab === 'student-directory') {
                        fetchAndDisplayStudentDirectory();
                    } else if (dataTab === 'add-new-student' || dataTab === 'edit-student-profile') {
                        populateClassesDropdowns(); // For student forms
                        document.getElementById('edit-student-form-section').style.display = 'none'; // Hide edit form for add
                        if(dataTab === 'add-new-student') {
                            document.getElementById('addNewStudentForm').reset();
                            updateStudentAgeField({value: ''}); // Clear age field on new
                            handleStudentNationalityChange('newStudentNationality'); // Reset Nationality dependent fields
                        }
                    } else if (dataTab === 'student-promotions') {
                        populateAcademicYearsDropdown('promoAcademicYearFrom');
                        populateAcademicYearsDropdown('promoAcademicYearTo');
                        populateClassesDropdowns('promoClassFrom'); // Use the same function for classes dropdown
                        populateClassesDropdowns('promoClassTo'); // Use the same function for classes dropdown
                        document.getElementById('studentsToPromoteSection').style.display = 'none'; // Hide student list initially
                    } else if (dataTab === 'student-status-change') {
                        populateStudentsForStatusChange();
                    } else if (dataTab === 'staff-directory') {
                        fetchAndDisplayStaffDirectory();
                    } else if (dataTab === 'add-new-staff' || dataTab === 'edit-staff-profile') {
                        document.getElementById('edit-staff-form-section').style.display = 'none';
                        if(dataTab === 'add-new-staff') {
                            document.getElementById('addNewStaffForm').reset();
                            updateStaffAgeField({value: ''});
                            handleStaffNationalityChange('newStaffNationality');
                        }
                    } else if (dataTab === 'assign-positions-roles') {
                        populateStaffForPositions();
                        resetAssignPositionsRolesForm();
                    } else if (dataTab === 'staff-performance-tracking') {
                        fetchAndDisplayStaffPerformance();
                        populateStaffForPerformanceReviews();
                        document.getElementById('addPerformanceReviewForm').reset();
                    }
                    else if (dataTab === 'guardian-directory') {
                        fetchAndDisplayGuardianDirectory();
                    } else if (dataTab === 'add-new-guardian' || dataTab === 'edit-guardian-profile') {
                        populateStudentSelectionForGuardian(); // For associated students dropdown
                        document.getElementById('edit-guardian-form-section').style.display = 'none';
                        if(dataTab === 'add-new-guardian') {
                            document.getElementById('addNewGuardianForm').reset();
                            updateGuardianAgeField({value: ''});
                        }
                    } else if (dataTab === 'link-unlink-students') {
                        populateGuardiansAndStudentsForLinkUnlink();
                    } else if (dataTab === 'academic-years') {
                        fetchAndDisplayAcademicYears();
                    } else if (dataTab === 'semesters') {
                        fetchAndDisplaySemesters();
                        populateAcademicYearsDropdown('semesterAcademicYearId');
                    } else if (dataTab === 'marking-periods') {
                        fetchAndDisplayMarkingPeriods();
                        populateAcademicYearsDropdown('markingPeriodAcademicYearId');
                        populateSemestersDropdown('markingPeriodSemesterId');
                    } else if (dataTab === 'period-transition') {
                        displayCurrentMarkingPeriod();
                    } else if (dataTab === 'grading-scales') {
                        fetchAndDisplayGradingScales();
                        resetGradingScaleForm();
                    } else if (dataTab === 'period-end-reminders') {
                        loadReminderSettings();
                    }
                }

                const sectionTitle = this.textContent.trim();
                currentSectionTitle.textContent = sectionTitle;
            }
        });
    });

    const initialTab = document.querySelector('.sidebar ul.components li.active a[data-tab="overview"]');
    if (initialTab) {
        initialTab.click();
    } else {
         const initialSection = document.querySelector('.sidebar ul.components li.active > a');
         if(initialSection) {
            currentSectionTitle.textContent = initialSection.textContent.trim();
         }
    }

    document.getElementById('addNewUserButtonOnDirectory').addEventListener('click', function() {
        document.querySelector('[data-tab="add-new-user"]').click();
    });
});
