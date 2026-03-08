import background from "../assets/background.png";
import { Link } from "react-router-dom";

const Home: React.FC = () => {
  return (
    <div
      className="flex flex-col items-center justify-center h-screen text-center bg-cover bg-center"
      style={{ backgroundImage: `url(${background})` }}
    >
      <h1 className="text-5xl font-bold mb-4 text-white">
        Mame Gass Diouf
      </h1>

      <p className="text-xl text-gray-200">
        Étudiant en Génie Informatique
      </p>

      <p className="mt-4 max-w-xl text-gray-200">
        Passionné par le développement web,
        les réseaux informatiques et les technologies modernes.
      </p>

      <Link to="/projects">
        <button className="bg-yellow-500 px-6 py-3 rounded-lg hover:bg-yellow-600 mt-6">
          Voir mes projets
        </button>
      </Link>
    </div>
  );
};

export default Home;