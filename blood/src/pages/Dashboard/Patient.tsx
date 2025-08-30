

const Patient = () => {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Liste des Patients</h2>
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-white p-4 rounded shadow">Patient 1</div>
        <div className="bg-white p-4 rounded shadow">Patient 2</div>
        <div className="bg-white p-4 rounded shadow">Patient 3</div>
      </div>
    </div>
  );
};

export default Patient;
