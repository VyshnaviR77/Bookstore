import React from 'react'
import Header from "../components/Header";
import Footer from "../../components/Footer";
import { Link } from "react-router-dom";
function PaymentError() {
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

      <p className="text-lg md:text-2xl my-4">
        Oops! Your payment didn’t go through. Don’t worry—no amount has been deducted. Please try again or choose another payment option.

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
        src="https://i.pinimg.com/originals/9d/16/7e/9d167e72839894c971c90f60ab00d916.gif"
        alt="failure"
        className="max-w-full h-auto" width={"200px"}
      />
    </div>

  </div>
</div>

      <Footer />
    </>
  )
}

export default PaymentError