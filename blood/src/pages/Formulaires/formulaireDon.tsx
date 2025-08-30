const formulaireDon = () => {
  return (
    <section className="py-16 bg-gray-100 ">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">
            Devenir Donneur
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Remplissez ce formulaire pour rejoindre notre réseau de donneurs de
            sang.
          </p>
        </div>
        <div className="bg-white rounded-lg shadow-md p-6 max-w-3xl mx-auto">
          <form className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label
                  htmlFor="firstname"
                  className="block text-gray-700 font-medium mb-2"
                >
                  Prénom
                </label>
                <input
                  type="text"
                  name="firstname"
                  className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-red-500"
                  required
                />
              </div>
              <div>
                <label
                  htmlFor="lastname"
                  className="block text-gray-700 font-medium mb-2"
                >
                  Nom
                </label>
                <input
                  type="text"
                  id="lastname"
                  name="lastname"
                  className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-red-500"
                  required
                />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label
                  htmlFor="email"
                  className="block text-gray-700 font-medium mb-2"
                >
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-red-500"
                  required
                />
              </div>
              <div>
                <label
                  htmlFor="phone"
                  className="block text-gray-700 font-medium mb-2"
                >
                  Téléphone
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-red-500"
                  required
                />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label
                  htmlFor="bloodtype"
                  className="block text-gray-700 font-medium mb-2"
                >
                  Groupe sanguin
                </label>
                <select
                  name="bloodtype"
                  className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-red-500"
                  required
                >
                  <option value="">Sélectionnez...</option>
                  <option value="A+">A+</option>
                  <option value="A-">A-</option>
                  <option value="B+">B+</option>
                  <option value="B-">B-</option>
                  <option value="AB+">AB+</option>
                  <option value="AB-">AB-</option>
                  <option value="O+">O+</option>
                  <option value="O-">O-</option>
                </select>
              </div>
              <div>
                <label
                  htmlFor="quartier"
                  className="block text-gray-700 font-medium mb-2"
                >
                  quartier
                </label>
                <input
                  type="text"
                  name="quartier"
                  className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-red-500"
                  required
                />
              </div>
            </div>
            <div>
              <label
                htmlFor="dernier don"
                className="block text-gray-700 font-medium mb-2"
              >
                Date de dernier don (le cas échéant)
              </label>
              <input
                type="date"
                name="dernier don"
                className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-red-500"
              />
            </div>
            <button
              type="submit"
              className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-full font-semibold transition w-full md:w-auto"
            >
              S'inscrire comme donneur
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default formulaireDon;
