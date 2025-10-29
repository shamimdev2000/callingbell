import React from "react";
import abc from "../../assets/abc.png";

const Login = () => {
  return (
     <div
      className="h-screen w-full bg-no-repeat bg-cover bg-center flex justify-center items-center"
      style={{ backgroundImage: `url(${abc})` }}>
      <div className="bg-white/10 backdrop-blur-md border border-white/30 rounded-2xl shadow-lg p-8 w-[90%] max-w-sm text-white">
        <h2 className="text-3xl font-semibold text-center mb-6">login</h2>

        <form className="flex flex-col space-y-5">
          <div className="border-b border-white/40 pb-2">
            <input
              type="text"
              placeholder="Username"
              className="bg-transparent outline-none w-full text-white placeholder:text-gray-200"
              required/>
          </div>
          <div className="border-b border-white/40 pb-2">
            <input
              type="password"
              placeholder="Password"
              className="bg-transparent outline-none w-full text-white placeholder:text-gray-200"
              required/>
          </div>
          <div className="flex justify-between items-center text-sm">
            <label className="flex items-center gap-2">
              <input type="checkbox" className="accent-white" />
              <span>Remember me</span>
            </label>
            <a href="#" className="hover:underline">
              Forgot Password?
            </a>
          </div>
          <button
            type="submit"
            className="w-full py-3 bg-[#823B56] text-white rounded-md font-semibold hover:bg-gray-200 transition-all"> Login </button>
          <p className="text-center text-sm mt-3">
            Don’t have an account?
            <span href="#" className="font-semibold hover:underline">
              Register</span></p>
        </form>
      </div>
    </div>
  );
};

export default Login;
