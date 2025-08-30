//import Navbar from './components/Navbar'
import Donneur from "./pages/Donneur";
import Hopital from "./pages/Hopital";
import { Routes, Route } from "react-router-dom";
import Patient from "./pages/Patient";
import Connection from "./pages/auth/Connection";
import Inscription from "./pages/auth/Inscription";
import Home from "./pages/Home";
import DashboardLayout from "./layouts/DashboardLayout";
import TableauPatient from "./pages/Dashboard/TableauPatient";
import Consultation from "./pages/Dashboard/Consultation";
import FormulaireDon from "./pages/Formulaires/formulaireDon";



const App = () => {
  return (
    <div>
      {/* <Navbar /> */}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Patient" element={<Patient />} />
        <Route path="/Donneur" element={<Donneur />} />
        <Route path="/Hopital" element={<Hopital />} />
        <Route path="/connection" element={<Connection />} />
        <Route path="/inscription" element={<Inscription />} />
        <Route path="formulaireDon" element={<FormulaireDon />} />
        <Route path="/tableau-de-bord" element={<DashboardLayout />}>
          <Route index element={<TableauPatient />} />
          <Route path="consultation" element={<Consultation />} />
          
          
         
        </Route>
      </Routes>
    </div>
  );
};

export default App;
