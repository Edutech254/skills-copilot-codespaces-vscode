const certifications = [
  {
    name: "Google Digital Marketing & E-commerce Certificate",
    provider: "Google",
    category: "Marketing",
    level: "Beginner",
    duration: "~6 months",
    link: "https://grow.google/certificates/digital-marketing-ecommerce/",
    free: true,
    description: "Learn digital marketing and e-commerce skills including SEO, SEM, email marketing, and analytics."
  },
  {
    name: "Google IT Support Certificate",
    provider: "Google",
    category: "IT",
    level: "Beginner",
    duration: "~6 months",
    link: "https://grow.google/certificates/it-support/",
    free: true,
    description: "Foundational IT support skills including troubleshooting, customer service, networking, operating systems, and security."
  },
  {
    name: "Google Data Analytics Certificate",
    provider: "Google",
    category: "Data",
    level: "Beginner",
    duration: "~6 months",
    link: "https://grow.google/certificates/data-analytics/",
    free: true,
    description: "Learn in-demand skills including data cleaning, problem solving, critical thinking, data visualization, and more."
  },
  {
    name: "Google Cloud Digital Leader",
    provider: "Google",
    category: "Cloud",
    level: "Beginner",
    duration: "~10 hours",
    link: "https://cloud.google.com/learn/certification/cloud-digital-leader",
    free: true,
    description: "Understand Google Cloud products and their value for organisations. Free learning path available."
  },
  {
    name: "AWS Cloud Practitioner Essentials",
    provider: "Amazon Web Services",
    category: "Cloud",
    level: "Beginner",
    duration: "~6 hours",
    link: "https://www.aws.training/Details/Curriculum?id=20685",
    free: true,
    description: "Understand AWS Cloud concepts, services, and terminology. Free self-paced digital training."
  },
  {
    name: "AWS Technical Essentials",
    provider: "Amazon Web Services",
    category: "Cloud",
    level: "Beginner",
    duration: "~4 hours",
    link: "https://www.aws.training/Details/Curriculum?id=11051",
    free: true,
    description: "Introduction to AWS products, services, and common solutions. Free digital training."
  },
  {
    name: "Microsoft Azure Fundamentals (AZ-900) Learning Path",
    provider: "Microsoft",
    category: "Cloud",
    level: "Beginner",
    duration: "~6 hours",
    link: "https://learn.microsoft.com/en-us/certifications/azure-fundamentals/",
    free: true,
    description: "Free learning path for AZ-900 covering cloud concepts, Azure services, security, privacy, compliance, and pricing."
  },
  {
    name: "Microsoft Power Platform Fundamentals (PL-900)",
    provider: "Microsoft",
    category: "Low-Code",
    level: "Beginner",
    duration: "~8 hours",
    link: "https://learn.microsoft.com/en-us/certifications/power-platform-fundamentals/",
    free: true,
    description: "Free learning path covering the business value of Power BI, Power Apps, Power Automate, and Power Virtual Agents."
  },
  {
    name: "Microsoft Security, Compliance, and Identity Fundamentals (SC-900)",
    provider: "Microsoft",
    category: "Security",
    level: "Beginner",
    duration: "~8 hours",
    link: "https://learn.microsoft.com/en-us/certifications/security-compliance-and-identity-fundamentals/",
    free: true,
    description: "Free learning path on security, compliance, and identity concepts across cloud-based and related Microsoft services."
  },
  {
    name: "IBM Data Science Professional Certificate",
    provider: "IBM",
    category: "Data",
    level: "Beginner",
    duration: "~3 months",
    link: "https://www.ibm.com/training/badge/data-science-professional-certificate-v2",
    free: true,
    description: "Free on IBM SkillsBuild. Covers data science tools, methodology, Python, databases, SQL, and machine learning."
  },
  {
    name: "IBM Cybersecurity Analyst Professional Certificate",
    provider: "IBM",
    category: "Security",
    level: "Intermediate",
    duration: "~8 months",
    link: "https://www.ibm.com/training/cybersecurity",
    free: true,
    description: "Develop skills for a cybersecurity analyst role including threat intelligence, digital forensics, and incident response."
  },
  {
    name: "HubSpot Inbound Marketing Certification",
    provider: "HubSpot",
    category: "Marketing",
    level: "Beginner",
    duration: "~4 hours",
    link: "https://academy.hubspot.com/courses/inbound-marketing",
    free: true,
    description: "Learn the inbound methodology and the flywheel model. Free course and certificate from HubSpot Academy."
  },
  {
    name: "HubSpot Content Marketing Certification",
    provider: "HubSpot",
    category: "Marketing",
    level: "Beginner",
    duration: "~6 hours",
    link: "https://academy.hubspot.com/courses/content-marketing",
    free: true,
    description: "Learn how to create a content creation framework, repurpose content, build an editorial calendar, and grow your audience."
  },
  {
    name: "HubSpot Digital Marketing Certification",
    provider: "HubSpot",
    category: "Marketing",
    level: "Beginner",
    duration: "~3 hours",
    link: "https://academy.hubspot.com/courses/digital-marketing",
    free: true,
    description: "Learn how to set up a website, build landing pages, define your brand voice, and create ads on social media."
  },
  {
    name: "HubSpot Email Marketing Certification",
    provider: "HubSpot",
    category: "Marketing",
    level: "Beginner",
    duration: "~3 hours",
    link: "https://academy.hubspot.com/courses/email-marketing",
    free: true,
    description: "Master email marketing fundamentals including contact management, segmentation, and email deliverability."
  },
  {
    name: "Salesforce Administrator Certification Prep",
    provider: "Salesforce",
    category: "CRM",
    level: "Intermediate",
    duration: "~40 hours",
    link: "https://trailhead.salesforce.com/en/credentials/administrator",
    free: true,
    description: "Free Trailhead trails to prepare for Salesforce Administrator certification. Covers org setup, user management, and more."
  },
  {
    name: "Salesforce Developer Fundamentals",
    provider: "Salesforce",
    category: "Development",
    level: "Beginner",
    duration: "~20 hours",
    link: "https://trailhead.salesforce.com/en/content/learn/trails/force_com_dev_beginner",
    free: true,
    description: "Learn to build apps on the Salesforce platform using Apex and Visualforce. Completely free on Trailhead."
  },
  {
    name: "freeCodeCamp Responsive Web Design",
    provider: "freeCodeCamp",
    category: "Web Development",
    level: "Beginner",
    duration: "~300 hours",
    link: "https://www.freecodecamp.org/learn/2022/responsive-web-design/",
    free: true,
    description: "Learn HTML, CSS and responsive design principles to build accessible, visually appealing web apps."
  },
  {
    name: "freeCodeCamp JavaScript Algorithms and Data Structures",
    provider: "freeCodeCamp",
    category: "Programming",
    level: "Beginner",
    duration: "~300 hours",
    link: "https://www.freecodecamp.org/learn/javascript-algorithms-and-data-structures/",
    free: true,
    description: "Learn JavaScript fundamentals, ES6, data structures, algorithms, and object-oriented programming."
  },
  {
    name: "freeCodeCamp Front End Development Libraries",
    provider: "freeCodeCamp",
    category: "Web Development",
    level: "Intermediate",
    duration: "~300 hours",
    link: "https://www.freecodecamp.org/learn/front-end-development-libraries/",
    free: true,
    description: "Learn Bootstrap, jQuery, SASS, React, and Redux for modern front-end web development."
  },
  {
    name: "freeCodeCamp Data Visualization",
    provider: "freeCodeCamp",
    category: "Data",
    level: "Intermediate",
    duration: "~300 hours",
    link: "https://www.freecodecamp.org/learn/data-visualization/",
    free: true,
    description: "Learn to visualize data using D3.js, create SVG charts, and work with JSON APIs."
  },
  {
    name: "freeCodeCamp Back End Development and APIs",
    provider: "freeCodeCamp",
    category: "Web Development",
    level: "Intermediate",
    duration: "~300 hours",
    link: "https://www.freecodecamp.org/learn/back-end-development-and-apis/",
    free: true,
    description: "Learn Node.js, Express, MongoDB, and build REST APIs."
  },
  {
    name: "Cisco Networking Basics",
    provider: "Cisco",
    category: "Networking",
    level: "Beginner",
    duration: "~22 hours",
    link: "https://www.netacad.com/courses/networking-basics",
    free: true,
    description: "Introduction to networking fundamentals, internet communication, and home network setup. Free on Cisco NetAcad."
  },
  {
    name: "Cisco Cybersecurity Essentials",
    provider: "Cisco",
    category: "Security",
    level: "Beginner",
    duration: "~30 hours",
    link: "https://www.netacad.com/courses/cybersecurity-essentials",
    free: true,
    description: "Develop an understanding of cybersecurity including vulnerabilities, threats, and defenses. Free on Cisco NetAcad."
  },
  {
    name: "Cisco Python Essentials 1",
    provider: "Cisco",
    category: "Programming",
    level: "Beginner",
    duration: "~25 hours",
    link: "https://www.netacad.com/courses/python-essentials-1",
    free: true,
    description: "Learn Python programming fundamentals, data types, control flow, functions, and modules. Free on Cisco NetAcad."
  },
  {
    name: "Meta Social Media Marketing Certificate",
    provider: "Meta",
    category: "Marketing",
    level: "Beginner",
    duration: "~5 months",
    link: "https://www.facebook.com/business/learn/certification",
    free: true,
    description: "Free Facebook Blueprint certification covering social media advertising and marketing on Meta platforms."
  },
  {
    name: "Alison Diploma in Web Design",
    provider: "Alison",
    category: "Web Development",
    level: "Beginner",
    duration: "~10 hours",
    link: "https://alison.com/course/diploma-in-web-design",
    free: true,
    description: "Free diploma covering HTML5, CSS3, JavaScript, and modern web design principles."
  },
  {
    name: "Alison Diploma in Project Management",
    provider: "Alison",
    category: "Management",
    level: "Beginner",
    duration: "~10 hours",
    link: "https://alison.com/course/diploma-in-project-management",
    free: true,
    description: "Learn project management fundamentals, scope, time, cost, quality, and risk management. Free certificate on completion."
  },
  {
    name: "Great Learning Academy: Machine Learning",
    provider: "Great Learning",
    category: "AI/ML",
    level: "Beginner",
    duration: "~7 hours",
    link: "https://www.mygreatlearning.com/academy/learn-for-free/courses/machine-learning",
    free: true,
    description: "Introduction to machine learning algorithms, supervised and unsupervised learning. Free certificate on completion."
  },
  {
    name: "Great Learning Academy: Python for Data Science",
    provider: "Great Learning",
    category: "Data",
    level: "Beginner",
    duration: "~5 hours",
    link: "https://www.mygreatlearning.com/academy/learn-for-free/courses/python-for-data-science",
    free: true,
    description: "Learn Python libraries like NumPy, Pandas, and Matplotlib for data analysis. Free certificate."
  },
  {
    name: "Semrush SEO Toolkit Course",
    provider: "Semrush",
    category: "Marketing",
    level: "Intermediate",
    duration: "~3 hours",
    link: "https://www.semrush.com/academy/courses/semrush-seo-toolkit-course/",
    free: true,
    description: "Learn to use Semrush tools for SEO research, auditing, and monitoring. Free certification exam included."
  },
  {
    name: "Hootsuite Social Marketing Certification",
    provider: "Hootsuite",
    category: "Marketing",
    level: "Beginner",
    duration: "~6 hours",
    link: "https://education.hootsuite.com/courses/social-marketing-certification",
    free: true,
    description: "Master social media marketing strategy, content, paid advertising, and analytics. Free certification."
  },
  {
    name: "LinkedIn Marketing Labs: Dynamic Ads",
    provider: "LinkedIn",
    category: "Marketing",
    level: "Beginner",
    duration: "~1 hour",
    link: "https://www.linkedin.com/learning/marketing-on-linkedin",
    free: true,
    description: "Learn to run effective ad campaigns on LinkedIn. Free certification via LinkedIn Marketing Labs."
  },
  {
    name: "Oracle Cloud Infrastructure Foundations",
    provider: "Oracle",
    category: "Cloud",
    level: "Beginner",
    duration: "~10 hours",
    link: "https://education.oracle.com/oracle-cloud-infrastructure-foundations-associate/pexam_1Z0-1085",
    free: true,
    description: "Free learning path and certification exam for Oracle Cloud Infrastructure fundamentals."
  },
  {
    name: "MongoDB Basics (M001)",
    provider: "MongoDB",
    category: "Database",
    level: "Beginner",
    duration: "~6 hours",
    link: "https://learn.mongodb.com/learning-paths/introduction-to-mongodb",
    free: true,
    description: "Learn MongoDB fundamentals, CRUD operations, aggregation, and indexing. Free certificate on MongoDB University."
  },
  {
    name: "Scrum.org Professional Scrum Master Open",
    provider: "Scrum.org",
    category: "Agile/Scrum",
    level: "Beginner",
    duration: "~5 hours",
    link: "https://www.scrum.org/open-assessments/scrum-open",
    free: true,
    description: "Free open assessment to test Scrum knowledge. Official practice assessment for PSM certifications."
  },
  {
    name: "Cybrary Introduction to IT and Cybersecurity",
    provider: "Cybrary",
    category: "Security",
    level: "Beginner",
    duration: "~7 hours",
    link: "https://www.cybrary.it/course/introduction-to-it-and-cybersecurity/",
    free: true,
    description: "Free introduction to IT and cybersecurity careers, covering networking, systems administration, and security."
  },
  {
    name: "edX CS50's Introduction to Computer Science",
    provider: "Harvard / edX",
    category: "Programming",
    level: "Beginner",
    duration: "~12 weeks",
    link: "https://www.edx.org/course/introduction-computer-science-harvardx-cs50x",
    free: true,
    description: "Harvard's iconic intro to computer science. Free audit; paid certificate of completion available."
  },
  {
    name: "Google Analytics Certification",
    provider: "Google",
    category: "Marketing",
    level: "Intermediate",
    duration: "~4 hours",
    link: "https://skillshop.docebosaas.com/learn/courses/14810/google-analytics-certification",
    free: true,
    description: "Demonstrate proficiency in Google Analytics 4. Free certification exam from Google Skillshop."
  },
  {
    name: "Google Ads Search Certification",
    provider: "Google",
    category: "Marketing",
    level: "Intermediate",
    duration: "~3 hours",
    link: "https://skillshop.docebosaas.com/learn/courses/14831/google-ads-search-certification",
    free: true,
    description: "Prove proficiency in Google Ads Search campaigns. Free certification from Google Skillshop."
  },
  {
    name: "AWS Builder Labs",
    provider: "Amazon Web Services",
    category: "Cloud",
    level: "Intermediate",
    duration: "Varies",
    link: "https://aws.amazon.com/training/digital/",
    free: true,
    description: "AWS offers hundreds of free digital training courses and learning plans for cloud skills development."
  }
];

const categories = ["All", ...new Set(certifications.map(c => c.category))].sort((a, b) =>
  a === "All" ? -1 : b === "All" ? 1 : a.localeCompare(b)
);

const providers = ["All", ...new Set(certifications.map(c => c.provider))].sort((a, b) =>
  a === "All" ? -1 : b === "All" ? 1 : a.localeCompare(b)
);

const levels = ["All", "Beginner", "Intermediate", "Advanced"];

let activeCategory = "All";
let activeLevel = "All";
let activeProvider = "All";
let searchQuery = "";

function renderFilters() {
  const categoryContainer = document.getElementById("category-filters");
  categoryContainer.innerHTML = categories.map(cat => `
    <button class="filter-btn ${activeCategory === cat ? "active" : ""}" data-category="${cat}" onclick="filterByCategory('${cat}')">
      ${cat}
    </button>
  `).join("");

  const levelSelect = document.getElementById("level-filter");
  levelSelect.innerHTML = levels.map(level => `
    <option value="${level}" ${activeLevel === level ? "selected" : ""}>${level}</option>
  `).join("");

  const providerSelect = document.getElementById("provider-filter");
  providerSelect.innerHTML = providers.map(provider => `
    <option value="${provider}" ${activeProvider === provider ? "selected" : ""}>${provider}</option>
  `).join("");
}

function getFilteredCertifications() {
  return certifications.filter(cert => {
    const matchesCategory = activeCategory === "All" || cert.category === activeCategory;
    const matchesLevel = activeLevel === "All" || cert.level === activeLevel;
    const matchesProvider = activeProvider === "All" || cert.provider === activeProvider;
    const query = searchQuery.toLowerCase();
    const matchesSearch = !query ||
      cert.name.toLowerCase().includes(query) ||
      cert.provider.toLowerCase().includes(query) ||
      cert.category.toLowerCase().includes(query) ||
      cert.description.toLowerCase().includes(query);
    return matchesCategory && matchesLevel && matchesProvider && matchesSearch;
  });
}

function getCategoryIcon(category) {
  const icons = {
    "Cloud": "☁️",
    "Marketing": "📈",
    "Data": "📊",
    "Security": "🔒",
    "Programming": "💻",
    "Web Development": "🌐",
    "IT": "🖥️",
    "Networking": "🔗",
    "AI/ML": "🤖",
    "Database": "🗄️",
    "Management": "📋",
    "Agile/Scrum": "🔄",
    "CRM": "👥",
    "Low-Code": "⚡",
    "Development": "🛠️"
  };
  return icons[category] || "📜";
}

function getLevelClass(level) {
  return {
    "Beginner": "level-beginner",
    "Intermediate": "level-intermediate",
    "Advanced": "level-advanced"
  }[level] || "level-beginner";
}

function renderCards() {
  const filtered = getFilteredCertifications();
  const container = document.getElementById("certifications-grid");
  const countEl = document.getElementById("results-count");

  countEl.textContent = `Showing ${filtered.length} of ${certifications.length} certifications`;

  if (filtered.length === 0) {
    container.innerHTML = `
      <div class="no-results">
        <div class="no-results-icon">🔍</div>
        <h3>No certifications found</h3>
        <p>Try adjusting your search or filters.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = filtered.map(cert => `
    <div class="cert-card">
      <div class="cert-card-header">
        <span class="cert-icon">${getCategoryIcon(cert.category)}</span>
        <span class="cert-category">${cert.category}</span>
        <span class="cert-level ${getLevelClass(cert.level)}">${cert.level}</span>
      </div>
      <h3 class="cert-name">${cert.name}</h3>
      <p class="cert-provider">🏢 ${cert.provider}</p>
      <p class="cert-description">${cert.description}</p>
      <div class="cert-footer">
        <span class="cert-duration">⏱️ ${cert.duration}</span>
        <a href="${cert.link}" target="_blank" rel="noopener noreferrer" class="cert-link-btn">
          View Certification →
        </a>
      </div>
    </div>
  `).join("");
}

function filterByCategory(category) {
  activeCategory = category;
  renderFilters();
  renderCards();
}

function filterByLevel(level) {
  activeLevel = level;
  renderCards();
}

function filterByProvider(provider) {
  activeProvider = provider;
  renderCards();
}

function handleSearch(event) {
  searchQuery = event.target.value;
  renderCards();
}

function clearFilters() {
  activeCategory = "All";
  activeLevel = "All";
  activeProvider = "All";
  searchQuery = "";
  document.getElementById("search-input").value = "";
  document.getElementById("level-filter").value = "All";
  document.getElementById("provider-filter").value = "All";
  renderFilters();
  renderCards();
}

document.addEventListener("DOMContentLoaded", () => {
  const totalCountEl = document.getElementById("total-count");
  if (totalCountEl) {
    totalCountEl.textContent = certifications.length;
  }
  renderFilters();
  renderCards();
});
