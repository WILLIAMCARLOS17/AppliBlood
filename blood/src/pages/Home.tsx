import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

const Home = () => {
  const navigate = useNavigate();
  return (
    <div className=" relative w-full h-screen bg-cover bg-center  ">
      <Navbar></Navbar>
      <div>
        <img
          src="https://images.unsplash.com/photo-1615461065624-21b562ee5566?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8Ymxvb2QlMjBkb25hdGlvbnxlbnwwfHwwfHx8MA%3D%3D"
          className="w-full  absolute object-cover"
        />
        <div className="  absolute inset-0 flex flex-col justify-center items-center bg-black/40 ">
          <p className="text-3xl md:text-4xl font-bold text-amber-50 mb-4 ">
            chaque don de sang compte!
          </p>
          <p className="text-xl md:text-2xl font-bold text-amber-50 mb-4">
            Rejoignez notre communauté de donneurs et aidez à sauver des vies.
            Votre don fait la différence.
          </p>
          <button
            onClick={() => navigate("/formulaireDon")}
            className="px-6 py-3 bg-red-700 hover:bg-amber-600 text-white font-semibold rounded-lg shadow-md transition cursor-pointer"
          >
            Devenir donneur
          </button>
        </div>
      </div>
    </div>
  );
};

export default Home;
