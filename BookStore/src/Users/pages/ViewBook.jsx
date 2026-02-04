import React, { useEffect, useState } from "react";
import Header from "../components/Header";
import Footer from "../../components/Footer";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBackward } from "@fortawesome/free-solid-svg-icons";
import { faDollarSign } from "@fortawesome/free-solid-svg-icons";
import { faEye } from "@fortawesome/free-solid-svg-icons";
import { faCamera } from "@fortawesome/free-solid-svg-icons";
import { useParams } from "react-router-dom";
import { ViewBookAPI } from "../../Services/allAPI";
import SERVER_URL from "../../Services/Server_url";
import { loadStripe } from "@stripe/stripe-js";
import { paymentAPI } from "../../Services/allAPI";
// import Stripe from "stripe";


function ViewBook() {
  const [modalstatus, setmodalstatus] = useState(false);
  const { id } = useParams();
  console.log(id); //692d2ca3a10786c1ed23eff1

  const [viewbook, setViewBook] = useState([]);
  console.log(viewbook); //{_id: '692d2ca3a10786c1ed23eff1', title: 'The Story of Doctor Dolittle', author: 'Hugh Lofting', noofpages: 250, ImgeUrl: 'https://upload.wikimedia.org/wikipedia/commons/5/54/Story_of_Doctor_Dolittle.jpg', …}

  const getSingleBook = async () => {
    console.log("view book");

    try {
      const token = sessionStorage.getItem("token");
      const reqHeader = {
        authorization: `Beare ${token}`,
      };
      const result = await ViewBookAPI(id, reqHeader);
      console.log(result); //{data: {…}, status: 200, statusText: 'OK', headers: AxiosHeaders, config: {…}, …}

      if (result.status === 200) {
        setViewBook(result.data);
      }
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    getSingleBook();
  }, []);

  // payment fn
  const makePayment = async () => {
    const stripe = await loadStripe(
      "pk_test_51SfM8q2Nic22sL9lUfTPto63iiDcTIUuS8t2i4HgcOpcjFFIK8MQlFzImFMTzfIVSCeKwYUOLrVPSt0QFeGlvq2E00hXJTFmqH"
    );

    // data to update in back-end
    const token = sessionStorage.getItem("token");

    const reqHeader = {
      authorization: `Beare ${token}`,
    };
    try {
      const result = await paymentAPI(viewbook, reqHeader);
      console.log(result); //{data:status:200data {sessionId: 'cs_test_a1wu5fD5NC0noaLXd60Wu7XRcwCAXA4rQEuPsKGdnjecIzkPGzQHEEXycy'}}
    window.location.href=result.data.url

    
      console.log(response);
      
    }
    
    catch (err) {
      console.log(err);
    }
  };

  return (
    <div>
      <Header />
      <div className="md:m-10  m-5">
        <div className="border  shadow p-5 ">
          <div className="md:grid grid-cols-4 gap-x-5 ">
            <div className="col-span-1">
              <img src={viewbook?.ImgeUrl} alt="" />
            </div>

            <iv className="col-span-3">
              <div className="flex text-center flex-col">
                <h1 className="text-xl font-bold">{viewbook?.title}</h1>
                <button onClick={() => setmodalstatus(true)}>
                
                  <FontAwesomeIcon icon={faEye} className="justify-end" />
                </button>
                <button className="text-blue-500 text-left">
                  {viewbook?.author}
                </button>

                {/* second */}
                <div className="md:grid grid-cols-3 my-10 gap-5">
                  <div className="">
                    <p>Publisher:{viewbook?.publisher} </p>
                    <p> Seller Mail:{viewbook?.UserEmail} </p>
                  </div>
                  <div>
                    <p> Language:{viewbook?.language} </p>
                    <p> No. of pages:{viewbook?.noofpages}</p>
                  </div>
                  <div>
                    <p>Real Price: ${viewbook?.price}</p>
                    <p> ISBN:{viewbook?.isbn}</p>
                  </div>
                </div>

                <p>{viewbook?.abstract}.</p>

                <div className="flex justify-end mt-5 gap-4">
                  <button className="bg-blue-400 p-2 rounded text-white">
                    <FontAwesomeIcon icon={faBackward} />
                    Back
                  </button>
                  <button
                    onClick={makePayment}
                    className="bg-green-800 p-2 rounded text-white"
                  >
                    Buy
                    <FontAwesomeIcon icon={faDollarSign} />
                  </button>
                </div>
              </div>
            </iv>
          </div>
        </div>
      </div>

      {/* createing moadal */}
      {modalstatus && (
        <div className="relative z-10" onClick={() => setmodalstatus(false)}>
          {/* inset set the background color to all */}
          <div className="bg-gray-400/75 fixed inset-0">
            {/* hghhv */}

            <div className="flex justify-center items-center mt-4">
              <div
                style={{ height: "550px", width: "700px" }}
                className="bg-white"
              >
                {/* modal header */}
                <div className="bg-black text-white flex justify-between items-center">
                  <h2>book images</h2>
                  <button>
                  
                    <FontAwesomeIcon icon={faEye} />
                  </button>
                </div>

                {/*modal body */}
                <div className="p-5 text-blue-500 flex items-center gap-2">
                  <FontAwesomeIcon icon={faCamera} />
                  <p className="text-sm font-bold  leading-tight">
                    Camera click of the book in the hand of seller
                  </p>
                </div>
                <div className="md:flex flex wrap mt-4">
                  {viewbook?.uploadImages?.map((img) => (
                    <img
                      src={`${SERVER_URL}/uploads/${img}`}
                      width={"100px"}
                      alt=""
                      className="w-150 h-84"
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}

export default ViewBook;
