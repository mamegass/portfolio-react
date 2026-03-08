type ProjectProps = {
  title: string
  description: string
  image: string
}

export default function ProjectCard({ title, description, image }: ProjectProps) {

  return (

    <div className="border rounded shadow hover:shadow-xl transform hover:scale-105 transition duration-300 p-4">

      <img
        src={image}
        alt={title}
        className="rounded mb-3"
      />

      <h3 className="text-xl font-bold">
        {title}
      </h3>

      <p className="mt-2 text-gray-600">
        {description}
      </p>

    </div>

  )
}