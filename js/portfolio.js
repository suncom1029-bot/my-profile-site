// Portfolio functionality

// Project data
const projects = [
    {
        id: 1,
        title: "ERP 재고 관리 시스템",
        description: "실시간 재고 추적 및 자동 발주 시스템. 입고, 출고, 반품 통계를 한눈에 확인할 수 있습니다.",
        image: "https://via.placeholder.com/1200x675/1a1a1a/64b5f6?text=ERP+재고+관리",
        categories: ["erp", "javascript"],
        technologies: ["HTML", "CSS", "JavaScript", "Database"],
        demoUrl: "#",
        codeUrl: "#"
    },
    {
        id: 2,
        title: "반응형 대시보드 UI",
        description: "모바일과 데스크톱을 위한 완전한 반응형 대시보드 인터페이스",
        image: "https://via.placeholder.com/1200x675/1a1a1a/81c784?text=반응형+대시보드",
        categories: ["html-css", "javascript"],
        technologies: ["HTML", "CSS", "JavaScript"],
        demoUrl: "#",
        codeUrl: "#"
    },
    {
        id: 3,
        title: "ERP 업무 프로세스 관리",
        description: "사원 관리, 급여 관리, 휴가 신청 등 통합 업무 관리 시스템",
        image: "https://via.placeholder.com/1200x675/1a1a1a/64b5f6?text=ERP+프로세스",
        categories: ["erp"],
        technologies: ["ERP System", "Database", "Project Management"],
        demoUrl: "#",
        codeUrl: "#"
    },
    {
        id: 4,
        title: "인터랙티브 데이터 시각화",
        description: "차트, 그래프 등을 활용한 동적 데이터 시각화 솔루션",
        image: "https://via.placeholder.com/1200x675/1a1a1a/81c784?text=데이터+시각화",
        categories: ["javascript"],
        technologies: ["JavaScript", "D3.js", "Canvas"],
        demoUrl: "#",
        codeUrl: "#"
    },
    {
        id: 5,
        title: "반응형 웹 디자인",
        description: "모든 디바이스에서 완벽하게 동작하는 반응형 웹사이트",
        image: "https://via.placeholder.com/1200x675/1a1a1a/81c784?text=반응형+웹",
        categories: ["html-css"],
        technologies: ["HTML", "CSS", "Responsive Design"],
        demoUrl: "#",
        codeUrl: "#"
    },
    {
        id: 6,
        title: "프로젝트 관리 도구",
        description: "팀 협업을 위한 프로젝트 계획 및 일정 관리 도구",
        image: "https://via.placeholder.com/1200x675/1a1a1a/64b5f6?text=프로젝트+관리",
        categories: ["erp", "javascript"],
        technologies: ["JavaScript", "Project Management", "Collaboration"],
        demoUrl: "#",
        codeUrl: "#"
    }
];

function initializePortfolio() {
    renderProjects(projects);
    setupFilterButtons();
}

/**
 * Render projects
 */
function renderProjects(projectsToRender) {
    const projectsGrid = document.getElementById('projectsGrid');

    if (!projectsGrid) return;

    projectsGrid.innerHTML = '';

    projectsToRender.forEach(project => {
        const projectCard = createProjectCard(project);
        projectsGrid.appendChild(projectCard);
    });

    // Add animation to new cards
    const cards = projectsGrid.querySelectorAll('.project-card');
    cards.forEach((card, index) => {
        card.style.animationDelay = `${index * 50}ms`;
    });
}

/**
 * Create project card element
 */
function createProjectCard(project) {
    const card = document.createElement('article');
    card.className = 'project-card';
    card.setAttribute('data-categories', project.categories.join(','));

    const technologiesTags = project.technologies
        .map(tech => `<span class="tech-tag">${tech}</span>`)
        .join('');

    card.innerHTML = `
        <div class="relative pt-[56.25%] overflow-hidden bg-gray-700">
            <img src="${project.image}" alt="${project.title}" class="absolute top-0 left-0 w-full h-full object-cover" loading="lazy">
        </div>
        <div class="p-6 flex flex-col flex-grow">
            <h3 class="text-2xl font-semibold text-gray-100 mb-2">${project.title}</h3>
            <p class="text-gray-400 mb-4 flex-grow">${project.description}</p>
            <div class="flex flex-wrap gap-2 mt-4">
                ${technologiesTags}
            </div>
        </div>
    `;

    return card;
}

/**
 * Setup filter buttons
 */
function setupFilterButtons() {
    const filterButtons = document.querySelectorAll('.filter-btn');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Update active button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            // Filter projects
            const filter = button.getAttribute('data-filter');
            filterProjects(filter);
        });
    });
}

/**
 * Filter projects by category
 */
function filterProjects(filter) {
    const cards = document.querySelectorAll('.project-card');

    cards.forEach(card => {
        const categories = card.getAttribute('data-categories').split(',');

        if (filter === 'all' || categories.includes(filter)) {
            card.classList.remove('hidden');
            // Trigger animation
            card.style.animation = 'none';
            setTimeout(() => {
                card.style.animation = '';
            }, 10);
        } else {
            card.classList.add('hidden');
        }
    });
}

/**
 * Get category label
 */
function getCategoryLabel(category) {
    const labels = {
        'all': '전체',
        'html-css': 'HTML/CSS',
        'javascript': 'JavaScript',
        'erp': 'ERP'
    };
    return labels[category] || category;
}
