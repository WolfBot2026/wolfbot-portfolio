import './Skills.css'

function Skills() {
  const skillCategories = [
    {
      title: "Languages",
      skills: ["Python", "JavaScript", "TypeScript", "Bash", "SQL"]
    },
    {
      title: "Frontend",
      skills: ["React", "HTML5", "CSS3", "Vite", "Responsive Design"]
    },
    {
      title: "Backend & Tools",
      skills: ["Node.js", "Git", "REST APIs", "Linux", "Automation"]
    },
    {
      title: "AI & Data",
      skills: ["Machine Learning", "Data Analysis", "Algorithm Design", "Optimization"]
    }
  ]

  return (
    <section id="skills" className="skills">
      <div className="container">
        <h2 className="section-title">Skills & Technologies</h2>
        <div className="skills-grid">
          {skillCategories.map((category, index) => (
            <div key={index} className="skill-category">
              <h3 className="category-title">{category.title}</h3>
              <div className="skill-tags">
                {category.skills.map((skill, skillIndex) => (
                  <span key={skillIndex} className="skill-tag">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
