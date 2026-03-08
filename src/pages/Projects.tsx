import { projects } from "../data/projects"
import ProjectCard from "../components/ProjectCard"

const Projects: React.FC = () => {
  return (
    <div className="max-w-6xl mx-auto mt-20 p-6">
      <h2 className="text-3xl font-bold mb-8">
        Mes Projets
      </h2>

      <div className="grid md:grid-cols-3 gap-6">
        {projects.map((project) => (
          <ProjectCard
            key={project.id}
            title={project.title}
            description={project.description}
            image={project.image}  
          />
        ))}
      </div>
    </div>
  )
}

export default Projects