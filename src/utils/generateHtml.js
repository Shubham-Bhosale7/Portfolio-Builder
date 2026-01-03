import themes from '../themes';

export default function generateHTML(portfolio) {
  const theme = themes[portfolio.theme] || themes.blue;
  return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${portfolio.name || 'My Portfolio'}</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            line-height: 1.6;
            color: #333;
        }
        .container {
            max-width: 1200px;
            margin: 0 auto;
            padding: 0 20px;
        }
        header {
            background: linear-gradient(135deg, ${theme.primary} 0%, ${theme.secondary} 100%);
            color: white;
            padding: 80px 0;
            text-align: center;
        }
        h1 {
            font-size: 3em;
            margin-bottom: 10px;
        }
        .subtitle {
            font-size: 1.5em;
            opacity: 0.9;
            margin-bottom: 20px;
        }
        .bio {
            max-width: 700px;
            margin: 20px auto;
            font-size: 1.1em;
            opacity: 0.95;
        }
        .contact-links {
            margin-top: 30px;
            display: flex;
            gap: 20px;
            justify-content: center;
            flex-wrap: wrap;
        }
        .contact-links a {
            color: white;
            text-decoration: none;
            padding: 10px 20px;
            background: rgba(255,255,255,0.2);
            border-radius: 25px;
            transition: all 0.3s;
        }
        .contact-links a:hover {
            background: rgba(255,255,255,0.3);
            transform: translateY(-2px);
        }
        section {
            padding: 60px 0;
        }
        section:nth-child(even) {
            background: ${theme.bg};
        }
        h2 {
            font-size: 2.5em;
            margin-bottom: 40px;
            text-align: center;
            color: ${theme.primary};
        }
        .skills-grid {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
            gap: 15px;
        }
        .skill-tag {
            background: ${theme.primary};
            color: white;
            padding: 12px 20px;
            border-radius: 25px;
            text-align: center;
            font-weight: 500;
        }
        .projects-grid {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
            gap: 30px;
        }
        .project-card {
            background: white;
            padding: 30px;
            border-radius: 10px;
            box-shadow: 0 4px 6px rgba(0,0,0,0.1);
            transition: transform 0.3s;
        }
        .project-card:hover {
            transform: translateY(-5px);
            box-shadow: 0 8px 12px rgba(0,0,0,0.15);
        }
        .project-card h3 {
            color: ${theme.primary};
            margin-bottom: 15px;
            font-size: 1.5em;
        }
        .project-card p {
            margin-bottom: 15px;
            color: #666;
        }
        .tech-tags {
            display: flex;
            flex-wrap: wrap;
            gap: 8px;
            margin-bottom: 15px;
        }
        .tech-tag {
            background: ${theme.bg};
            color: ${theme.secondary};
            padding: 5px 12px;
            border-radius: 15px;
            font-size: 0.85em;
        }
        .project-link {
            color: ${theme.primary};
            text-decoration: none;
            font-weight: 600;
        }
        .education-item {
            background: white;
            padding: 30px;
            border-radius: 10px;
            margin-bottom: 20px;
            border-left: 4px solid ${theme.primary};
        }
        .education-item h3 {
            color: ${theme.primary};
            margin-bottom: 10px;
        }
        .education-item .institution {
            font-size: 1.1em;
            color: #666;
            margin-bottom: 5px;
        }
        .education-item .year {
            color: #999;
            font-weight: 600;
            margin-bottom: 10px;
        }
        footer {
            background: #333;
            color: white;
            text-align: center;
            padding: 30px 0;
        }
        @media (max-width: 768px) {
            h1 {
                font-size: 2em;
            }
            .subtitle {
                font-size: 1.2em;
            }
            .projects-grid {
                grid-template-columns: 1fr;
            }
        }
    </style>
</head>
<body>
    <header>
        <div class="container">
            <h1>${portfolio.name || 'Your Name'}</h1>
            <div class="subtitle">${portfolio.title || 'Your Title'}</div>
            ${portfolio.bio ? `<p class="bio">${portfolio.bio}</p>` : ''}
            <div class="contact-links">
                ${portfolio.email ? `<a href="mailto:${portfolio.email}">📧 Email</a>` : ''}
                ${portfolio.phone ? `<a href="tel:${portfolio.phone}">📞 Phone</a>` : ''}
                ${portfolio.linkedin ? `<a href="${portfolio.linkedin}" target="_blank">💼 LinkedIn</a>` : ''}
                ${portfolio.github ? `<a href="${portfolio.github}" target="_blank">🔗 GitHub</a>` : ''}
                ${portfolio.website ? `<a href="${portfolio.website}" target="_blank">🌐 Website</a>` : ''}
            </div>
        </div>
    </header>

    ${portfolio.skills.length > 0 ? `
    <section id="skills">
        <div class="container">
            <h2>Skills</h2>
            <div class="skills-grid">
                ${portfolio.skills.map(skill => `<div class="skill-tag">${skill}</div>`).join('')}
            </div>
        </div>
    </section>
    ` : ''}

    ${portfolio.projects.length > 0 ? `
    <section id="projects">
        <div class="container">
            <h2>Projects</h2>
            <div class="projects-grid">
                ${portfolio.projects.map(project => `
                    <div class="project-card">
                        <h3>${project.title}</h3>
                        <p>${project.description}</p>
                        ${project.technologies ? `
                            <div class="tech-tags">
                                ${project.technologies.split(',').map(tech => `<span class="tech-tag">${tech.trim()}</span>`).join('')}
                            </div>
                        ` : ''}
                        ${project.link ? `<a href="${project.link}" target="_blank" class="project-link">View Project →</a>` : ''}
                    </div>
                `).join('')}
            </div>
        </div>
    </section>
    ` : ''}

    ${portfolio.education.length > 0 ? `
    <section id="education">
        <div class="container">
            <h2>Education</h2>
            ${portfolio.education.map(edu => `
                <div class="education-item">
                    <h3>${edu.degree}</h3>
                    <div class="institution">${edu.institution}</div>
                    <div class="year">${edu.year}</div>
                    ${edu.description ? `<p>${edu.description}</p>` : ''}
                </div>
            `).join('')}
        </div>
    </section>
    ` : ''}

    <footer>
        <div class="container">
            <p>&copy; ${new Date().getFullYear()} ${portfolio.name || 'Your Name'}. All rights reserved.</p>
        </div>
    </footer>
</body>
</html>`;
}
