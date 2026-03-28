import React from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router";
const UserInfo = () => {
  const user = useSelector((state) => state.userInfo);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white shadow-lg rounded-xl p-8 w-87.5 space-y-3">
        <h2 className="text-2xl font-bold text-center text-gray-700">
          User Information
        </h2>

        <p className="text-gray-600">
          <span className="font-semibold">Name:</span> {user.name}
        </p>

        <p className="text-gray-600">
          <span className="font-semibold">Email:</span> {user.email}
        </p>

        <p className="text-gray-600">
          <span className="font-semibold">Age:</span> {user.age}
        </p>
        <Link
          to="/"
          className="inline-block bg-blue-500 hover:bg-blue-600 text-white px-5 py-2 rounded-lg font-semibold transition"
        >
          Back To Home
        </Link>
      </div>
    </div>
  );
};

export default UserInfo;
