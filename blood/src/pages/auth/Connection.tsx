import { useNavigate } from "react-router-dom";
import Logo from "../../components/Logo";
import { HiMiniEyeSlash } from "react-icons/hi2";
import { useForm } from "react-hook-form";

const Inscription = () => {
  const navigate = useNavigate();
  // Initialisation de React Hook Form
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  // Fonction de soumission
  const onSubmit = () => {
    console.log("Données du formulaire:",);
    // Ici tu peux envoyer les données à ton API
  };
  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div className="min-h-screen flex items-center justify-center bg-cover bg-center ">
        <img
          src="https://images.unsplash.com/photo-1615461065624-21b562ee5566?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8Ymxvb2QlMjBkb25hdGlvbnxlbnwwfHwwfHx8MA%3D%3D"
          className="w-full h-[100vh] absolute object-cover"
        />

        <div className="bg-black/80 w-full h-[100vh] absolute"></div>
        <div className="absolute">
          <div className="">
            <div className=" ">
              <div className="bg-red-900/80 p-10 rounded-2xl w-full relative  ">
                <div className="flex justify-center items-center mb-4">
                  <Logo className="w-30 h-30 flex " />
                </div>

                <div>
                  <p className="text-white font-bold text-center mb-5">
                    Connecter vous pour commencer!
                  </p>
                </div>
                <div className="flex flex-col justify-center items-center">
                  <div className="w-full">
                    <input
                      {...register("email", {
                        required: "L'email est obligatoire",
                        pattern: {
                          value: /^\S+@\S+$/i,
                          message: "Email invalide",
                        },
                      })}
                      className=" p-2 mb-3 w-full rounded-2xl bg-transparent border border-white text-white placeholder-white"
                      placeholder="entrer votre email"
                    />
                    {errors.email?.message && (
                      <p className="text-white text-sm">
                        {errors.email?.message as string}
                      </p>
                    )}
                  </div>
                  <div className="w-full relative">
                    <input
                      {...register("password", {
                        required: "Le mot de passe est obligatoire",
                        minLength: {
                          value: 8,
                          message: "Au moins 8 caractères",
                        },
                      })}
                      className=" p-2 mb-3 w-full rounded-2xl bg-transparent border border-white text-white placeholder-white"
                      placeholder="mot de passe "
                      type="password"
                    ></input>{" "}
                    {errors.password?.message && (
                      <p className="text-white text-sm mb-0">
                        {errors.password?.message as string}
                      </p>
                    )}
                    <button>
                      {" "}
                      <HiMiniEyeSlash className="absolute cursor-pointer text-white top-3 right-3" />
                    </button>
                  </div>
                  <div className="w-2xl flex justify-center items-center  ">
                    <button className=" w-2xs border-2 mt-6  rounded-3xl text-white bg-blue-900 font-bold  ">
                      Connexion
                    </button>
                  </div>
                  <div className="flex flex-row gap-1 mt-4">
                    <p className="text-white">vous n'avez pas de compte?</p>
                    <button
                      onClick={() => navigate("/Inscription")}
                      className="text-amber-300 font-bold cursor-pointer"
                    >
                      s'inscrire
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </form>
  );
};

export default Inscription;
