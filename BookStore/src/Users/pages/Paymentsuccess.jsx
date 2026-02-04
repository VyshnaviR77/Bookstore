import React from "react";
import Header from "../components/Header";
import Footer from "../../components/Footer";
import { Link } from "react-router-dom";
function Paymentsuccess() {
  return (
    <>
      <Header />

      <div className="container mx-auto my-10 px-4">
  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
    
    {/* Left Content */}
    <div>
      <h1 className="md:text-4xl text-2xl text-blue-400 font-bold">
        Congratulations
      </h1>

      <p className="text-lg md:text-2xl my-4"z>
        Thank you for shopping with our bookstore! Your order means a lot
        to us. We hope these books bring you knowledge, joy, and
        inspiration. Happy reading!
      </p>

      <Link to={"/all-books"}>
        <button className="bg-blue-900 text-white px-6 py-3 my-5 
          hover:border hover:border-blue-800 hover:text-blue-800 transition">
          Back
        </button>
      </Link>
    </div>

    {/* Right Image */}
    <div className="flex justify-center md:justify-end">
      <img
        src="https://i.sstatic.net/ZRTb6.gif"
        alt="Success"
        className="max-w-full h-auto" width={"200px"}
      />
    </div>

  </div>
</div>

      <Footer />
    </>
  );
}

export default Paymentsuccess;
