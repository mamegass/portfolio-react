export type Project = {
  id: number
  title: string
  description: string
  image: string
}

// Tableau des projets
export const projects: Project[] = [
  {
    id: 1,
    title: "Site Restaurant",
    description: "Site WordPress développé pour un restaurant",
    image: "/asset/" 
  },
  {
    id: 2,
    title: "Gestion Étudiants",
    description: "Application PHP pour gérer les notes",
    image: "/assets/"
  },
  {
    id: 3,
    title: "Photoshop",
    description: "Affiche restaurant réalisée avec Photoshop",
    image: "/assets/image3.png" 
  }
]