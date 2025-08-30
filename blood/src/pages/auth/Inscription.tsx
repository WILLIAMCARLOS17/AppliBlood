import { useNavigate } from "react-router-dom";
import Logo from "../../components/Logo";
import { HiMiniEye, HiMiniEyeSlash } from "react-icons/hi2";
import { useForm } from "react-hook-form";
import { useState } from "react";

const Inscription = () => {
  const navigate = useNavigate();
  const [togglePassword, setTogglePasswordVisibility] =
    useState<boolean>(false);

  // Initialisation de React Hook Form
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  // Fonction de soumission
  const onSubmit = () => {
    console.log("Données du formulaire:");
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
              <div className="bg-red-900/80 p-10 rounded-2xl w-3xl ">
                <div className="flex justify-center items-center mb-4">
                  <Logo className="w-30 h-30 flex " />
                </div>

                <div>
                  <p className="text-white font-bold text-center mb-5">
                    inscrivez vous pour commencer!
                  </p>
                </div>
                <div className="flex w-full justify-between gap-4">
                  <div className="   w-full">
                    <input
                      {...register("nom", {
                        required: "Le nom est obligatoire",
                      })}
                      className="w-full p-2 mb-3 rounded-2xl bg-transparent border border-white text-white placeholder-white"
                      placeholder="entrer votre nom"
                    />
                    {errors.nom?.message && (
                      <p className="text-red-400 text-sm">
                        {errors.nom?.message as string}
                      </p>
                    )}
                  </div>
                  <div className="w-full ">
                    <input
                      {...register("email", {
                        required: "L'email est obligatoire",
                        pattern: {
                          value: /^\S+@\S+$/i,
                          message: "Email invalide",
                        },
                      })}
                      className="w-full p-2  mb-3 rounded-2xl bg-transparent border border-white text-white placeholder-white"
                      placeholder="entrer votre email"
                    />
                    {errors.email?.message && (
                      <p className="text-red-400 text-sm">
                        {errors.email?.message as string}
                      </p>
                    )}
                  </div>
                </div>
                <div className="flex justify-between gap-4 ">
                  <div className="w-full">
                    <input
                      {...register("telephone", {
                        required: "Le téléphone est obligatoire",
                        minLength: {
                          value: 9,
                          message: "Numéro trop court",
                        },
                      })}
                      className=" w-full p-2 mb-3 rounded-2xl bg-transparent border border-white text-white placeholder-white"
                      placeholder="telephone"
                    />
                    {errors.telephone?.message && (
                      <p className="text-red-400 text-sm">
                        {errors.telephone?.message as string}
                      </p>
                    )}
                  </div>
                  <div className="w-full">
                    <select
                      className="w-full p-2 mb-3 rounded-2xl  border border-white text-white"
                      {...register("genre", {
                        required: "Le genre est obligatoire",
                      })}
                    >
                      <option value="">Sélectionnez votre sexe</option>
                      <option className="text-black">Masculin</option>
                      <option className="text-black">Feminin</option>
                    </select>
                    {errors.genre?.message && (
                      <p className="text-red-400 text-sm">
                        {errors.genre?.message as string}
                      </p>
                    )}
                  </div>
                </div>
                <div className="flex justify-between gap-3 w-full">
                  <div className="w-full">
                    <select
                      {...register("groupe", {
                        required: "Le groupe sanguin est obligatoire",
                      })}
                      className="w-full p-2 mb-3 rounded-2xl bg-transparent border border-white text-white placeholder-white"
                    >
                      <option className="text-black" value="">
                        Sélectionnez votre groupe sanguin
                      </option>
                      <option className="text-black">A+</option>
                      <option className="text-black">A-</option>
                      <option className="text-black">B+</option>
                      <option className="text-black">B-</option>
                      <option className="text-black">O+</option>
                      <option className="text-black">O-</option>
                      <option className="text-black">AB+</option>
                      <option className="text-black">AB-</option>
                    </select>
                    {errors.groupe?.message && (
                      <p className="text-red-400 text-sm">
                        {errors.groupe?.message as string}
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
                      className="w-full p-2 mb-3 rounded-2xl bg-transparent border border-white text-white placeholder-white"
                      placeholder="mot de passe "
                      type={togglePassword ? "text" : "password"}
                    />
                    <button
                      onClick={() =>
                        setTogglePasswordVisibility(!togglePassword)
                      }
                    >
                      {togglePassword ? (
                        <HiMiniEye className="absolute cursor-pointer text-white top-3 right-3" />
                      ) : (
                        <HiMiniEyeSlash className="absolute cursor-pointer text-white top-3 right-3" />
                      )}
                    </button>

                    {errors.password?.message && (
                      <p className="text-red-400 text-sm">
                        {errors.password?.message as string}
                      </p>
                    )}
                  </div>
                </div>
                <div>
                  <div className="flex justify-center items-center h-[100%]">
                    <button className="border-2 mt-10 w-2xs rounded-xl  text-white bg-blue-900 font-bold ">
                      s'inscrire
                    </button>
                  </div>
                  <div className=" flex flex-row mt-8 justify-center items-center gap-1">
                    <p className="text-white text-center">
                      vous avez deja un compte?
                    </p>
                    <button
                      onClick={() => navigate("/Connection")}
                      className="font-bold text-amber-300 "
                    >
                      Se connecter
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
