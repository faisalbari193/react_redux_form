import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { userInfo } from "../features/userSlice";
import { useNavigate } from "react-router";

const UserForm = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [age, setAge] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    dispatch(
      userInfo({
        name,
        email,
        age,
      }),
    );

    setName("");
    setEmail("");
    setAge("");

    navigate("/userinfo");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-lg rounded-xl p-8 w-[350px] space-y-4"
      >
        <h2 className="text-2xl font-bold text-center text-gray-700">
          User Form
        </h2>

        <input
          className="w-full border p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          value={name}
          type="text"
          placeholder="Enter Name"
          onChange={(e) => setName(e.target.value)}
        />

        <input
          className="w-full border p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          value={email}
          type="email"
          placeholder="Enter Email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          className="w-full border p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          value={age}
          type="number"
          placeholder="Enter Age"
          onChange={(e) => setAge(e.target.value)}
        />

        <button className="w-full bg-blue-500 hover:bg-blue-600 text-white py-2 rounded-lg font-semibold">
          Submit
        </button>
      </form>
    </div>
  );
};

export default UserForm;
