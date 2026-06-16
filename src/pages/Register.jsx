import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Register() {

  const [name, setName] = useState("");

  const navigate = useNavigate();

  const handleRegister = () => {

    if(name.trim() !== "") {

      localStorage.setItem("username", name);

      navigate("/home");
    }
  };

  return (
    <div className="p-5">

      <h1 className="text-3xl mb-4">Registration</h1>

      <input
        type="text"
        placeholder="Enter Name"
        className="border p-2"
        value={name}
        onChange={(e)=>setName(e.target.value)}
      />

      <button
        onClick={handleRegister}
        className="bg-green-500 text-white p-2 ml-2"
      >
        Register
      </button>

    </div>
  );
}

export default Register;