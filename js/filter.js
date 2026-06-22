// Project Filtering and Search Functionality

const projectSearch = document.getElementById('project-search');
const techFilter = document.getElementById('tech-filter');
const projectsContainer = document.getElementById('projects-container');
const noResults = document.getElementById('no-results');

// Initialize filter functionality
if (projectSearch || techFilter) {
    initializeFilters();
}

function initializeFilters() {
    // Search functionality
    if (projectSearch) {
        projectSearch.addEventListener('input', debounce(filterProjects, 300));
    }

    // Tech filter functionality
    if (techFilter) {
        techFilter.addEventListener('change', filterProjects);
    }
}

// Debounce function to avoid excessive filtering
function debounce(func, delay) {
    let timeoutId;
    return function(...args) {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => func.apply(this, args), delay);
    };
}

// Filter projects based on search and technology
function filterProjects() {
    const searchTerm = projectSearch ? projectSearch.value.toLowerCase().trim() : '';
    const selectedTech = techFilter ? techFilter.value : '';

    const projects = document.querySelectorAll('.project-item');
    let visibleCount = 0;

    projects.forEach(project => {
        const projectText = project.textContent.toLowerCase();
        const projectTech = project.getAttribute('data-tech');

        // Check search term match
        const matchesSearch = !searchTerm || projectText.includes(searchTerm);

        // Check technology match
        const matchesTech = !selectedTech || projectTech === selectedTech;

        // Show or hide project
        if (matchesSearch && matchesTech) {
            project.style.display = 'block';
            project.classList.add('animate__animated', 'animate__fadeIn');
            visibleCount++;

            // Track filter
            if (typeof gtag !== 'undefined') {
                gtag('event', 'project_filter', {
                    'search_term': searchTerm,
                    'technology': selectedTech
                });
            }
        } else {
            project.style.display = 'none';
            project.classList.remove('animate__animated', 'animate__fadeIn');
        }
    });

    // Show/hide no results message
    if (visibleCount === 0) {
        if (noResults) {
            noResults.style.display = 'block';
        }
    } else {
        if (noResults) {
            noResults.style.display = 'none';
        }
    }

    // Add animation to results
    if (projectsContainer) {
        projectsContainer.classList.add('animate__animated', 'animate__fadeIn');
    }
}

// Clear filters
function clearFilters() {
    if (projectSearch) {
        projectSearch.value = '';
    }
    if (techFilter) {
        techFilter.value = '';
    }
    filterProjects();
}

// Keyboard shortcut to clear filters (Escape key)
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && projectSearch && projectSearch.value) {
        clearFilters();
    }
});

// Advanced search functionality (optional)
function advancedSearch(projects, searchTerm) {
    const keywords = searchTerm.split(' ').filter(k => k.length > 0);

    return projects.filter(project => {
        const projectText = project.textContent.toLowerCase();
        return keywords.every(keyword => projectText.includes(keyword));
    });
}

// Sort projects by date (most recent first)
function sortProjectsByDate() {
    const projects = Array.from(document.querySelectorAll('.project-item'));
    projects.sort((a, b) => {
        const dateA = new Date(a.getAttribute('data-date') || 0);
        const dateB = new Date(b.getAttribute('data-date') || 0);
        return dateB - dateA;
    });

    if (projectsContainer) {
        projectsContainer.innerHTML = '';
        projects.forEach(project => {
            projectsContainer.appendChild(project);
        });
    }
}

// Get filter statistics
function getFilterStats() {
    const projects = document.querySelectorAll('.project-item');
    const stats = {
        total: projects.length,
        byTechnology: {}
    };

    projects.forEach(project => {
        const tech = project.getAttribute('data-tech');
        stats.byTechnology[tech] = (stats.byTechnology[tech] || 0) + 1;
    });

    return stats;
}

// Expose filter functions to window for external access
window.projectFilter = {
    filter: filterProjects,
    clear: clearFilters,
    sort: sortProjectsByDate,
    stats: getFilterStats,
    search: (term) => {
        if (projectSearch) {
            projectSearch.value = term;
            filterProjects();
        }
    },
    filterByTech: (tech) => {
        if (techFilter) {
            techFilter.value = tech;
            filterProjects();
        }
    }
};

// Add filter UI enhancements
function enhanceFilterUI() {
    const filterContainer = document.querySelector('.projects-controls');
    if (!filterContainer) return;

    // Add clear button
    const clearButton = document.createElement('button');
    clearButton.className = 'btn btn-sm btn-outline-secondary';
    clearButton.innerHTML = '<i class="fas fa-times"></i> Clear Filters';
    clearButton.style.marginTop = '1rem';
    clearButton.addEventListener('click', clearFilters);

    // Create a wrapper for better styling
    const filterWrapper = document.createElement('div');
    filterWrapper.className = 'filter-wrapper mt-3';
    filterWrapper.appendChild(clearButton);

    filterContainer.appendChild(filterWrapper);
}

// Initialize on DOM ready
document.addEventListener('DOMContentLoaded', () => {
    // Log filter statistics
    const stats = getFilterStats();
    console.log('Projects Statistics:', stats);

    // Enhance UI
    enhanceFilterUI();
});

// Real-time filter feedback
if (projectSearch) {
    projectSearch.addEventListener('focus', () => {
        projectSearch.parentElement.style.boxShadow = '0 0 0 0.2rem rgba(107, 93, 255, 0.15)';
    });

    projectSearch.addEventListener('blur', () => {
        projectSearch.parentElement.style.boxShadow = 'none';
    });
}

// Highlight search term in results (optional)
function highlightSearchTerm(term) {
    const projects = document.querySelectorAll('.project-item:not([style*="display: none"])');

    projects.forEach(project => {
        const projectBody = project.querySelector('.project-body');
        if (!projectBody) return;

        const text = projectBody.innerHTML;
        const regex = new RegExp(`(${term})`, 'gi');
        projectBody.innerHTML = text.replace(regex, '<mark>$1</mark>');
    });
}

// Add keyboard navigation
document.addEventListener('keydown', (e) => {
    // Alt + S = Focus search
    if (e.altKey && e.key === 's' && projectSearch) {
        projectSearch.focus();
        e.preventDefault();
    }

    // Alt + F = Focus filter
    if (e.altKey && e.key === 'f' && techFilter) {
        techFilter.focus();
        e.preventDefault();
    }
});

// Mobile touch optimizations
if (window.matchMedia('(hover: none)').matches) {
    // Add touch-friendly feedback
    document.querySelectorAll('.project-item').forEach(item => {
        item.addEventListener('touchstart', () => {
            item.style.opacity = '0.8';
        });

        item.addEventListener('touchend', () => {
            item.style.opacity = '1';
        });
    });
}