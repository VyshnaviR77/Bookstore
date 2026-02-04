import React from 'react'
import Header from '../components/Header'
import Footer from '../../components/Footer'
// import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
// import { faLocationDot } from '@fortawesome/free-solid-svg-icons'
function Contact() {
  return (
    <div>
      <Header/>
      <div className="flex flex-col items-center justify-center my-6 px-4">
        {/* Title */}
        <h1 className="font-bold text-3xl mb-4 text-center">CONTACT</h1>

        {/* Description */}
        <div className="max-w-6xl mx-auto">
          <p className="text-justify text-gray-700 mb-8">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Esse ratione,
            officia delectus consequuntur, dicta libero magni omnis architecto
            voluptas culpa praesentium ipsum assumenda quae dolor, nihil rerum
            fugit expedita corrupti. Lorem ipsum dolor sit amet consectetur
            adipisicing elit. Optio maiores fuga, modi vel accusantium magnam ex,
            ratione aliquam eius odit consequuntur earum, itaque nulla labore
            veritatis quis aut atque!
          </p>

          {/* Contact Info */}
          <div className="flex flex-col sm:flex-row justify-between gap-8 mt-6 text-center py-4 border-y border-gray-100">
            <div className="flex flex-col items-center sm:items-start gap-3">
              <img src="/location-icon.png" alt="Location" className="w-5 h-5" />
              <span className="text-gray-800">
                123 Main Street, Apt 4B,
                <br />
                Anytown, CA 91234
              </span>
            </div>

            <div className="flex flex-col items-center gap-3">
              <img src="/envelope-icon.png" alt="Email" className="w-5 h-5" />
              <span className="text-gray-800">Bookstore@gmail.com</span>
            </div>

            <div className="flex flex-col items-center sm:items-end gap-3">
              <img src="/phone-icon.png" alt="Phone" className="w-5 h-5" />
              <span className="text-gray-800">‪+91 9874561230‬</span>
            </div>
          </div>

          {/* Form + Map Section */}
          <div className="grid md:grid-cols-2 justify-center items-center gap-8 mt-10">
            {/* Form */}
            <div className="shadow-lg p-6 bg-white h-[450px] w-full flex flex-col justify-between border border-gray-100">
              <h2 className="text-xl font-semibold mb-4 text-gray-800">
                Send me a Message
              </h2>
              <form className="flex flex-col gap-4">
                <input
                  type="text"
                  placeholder="Name"
                  className="border border-gray-300 p-3 rounded-md"
                />
                <input
                  type="email"
                  placeholder="Email ID"
                  className="border border-gray-300 p-3 rounded-md"
                />
                <textarea
                  rows="3"
                  placeholder="Message"
                  className="border border-gray-300 p-3 rounded-md resize-none"
                />
                <button
                  type="submit"
                  className="mt-2 bg-[#1F2937] text-white p-3 rounded-md hover:bg-[#111827] transition"
                >
                  Send
                </button>
              </form>
            </div>

            {/* Map */}
            <div className="shadow-lg rounded-2xl overflow-hidden h-[450px] w-full border border-gray-100">
              <iframe
                title="map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3930.2094249827265!2d76.29988497463865!3d9.981635473494958!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b080d3e5d11a70f%3A0xa2442d89a3ed8b8a!2sKakkanad%2C%20Kerala!5e0!3m2!1sen!2sin!4v1698920575015!5m2!1sen!2sin"
                width="100%"
                height="100%"

              ></iframe>
            </div>
          </div>
        </div>
      </div>


      <Footer/>
    </div>
  )
}

export default Contact
