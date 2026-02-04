import { useState, useEffect } from "react";
import Header from "../components/Header";
import Footer from "../../components/Footer";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCircleCheck,
  faXmark,
  faCircleUser,
} from "@fortawesome/free-solid-svg-icons";
import { faPlus } from "@fortawesome/free-solid-svg-icons";
import { addBookAPI } from "../../Services/allAPI";
import { toast } from "react-toastify";
import { getuserbooksAPI } from "../../Services/allAPI";
import { boughtuserbooksAPI } from "../../Services/allAPI";
import { deleteuserbooksAPI } from "../../Services/allAPI";

import SERVER_URL from "../../Services/Server_url";
import { updateAdminAPI } from "../../Services/allAPI";
function Profile() {
  const [modalstatus, setmodalstatus] = useState(false);

  // create state for each tab
  const [sellBooks, setSellbookstatus] = useState(true);
  const [BookStatus, setbookstatus] = useState(false);
  const [purchaseStatus, setPurchasestatus] = useState(false);
  const [boghtbook, setBoughtbook] = useState([]);
  const [allbook, setallbook] = useState([]);

  const [users, setUsers] = useState({
    bio: "",
    email: "",
    username: "",
    password: "",
    confirmPsd: "",
    profile: "",
  });
  console.log(users);

  const [exitingImg, setExitingImg] = useState("");
  const [previewUserImg, setPreviewUserImg] = useState("");

  // get token
  const [token, setToken] = useState("");
  useEffect(() => {
    if (sessionStorage.getItem("token")) {
      setToken(sessionStorage.getItem("token"));
    }

    handleUsefromSession()
  }, []);
  // addbook
  const [bookdetails, setBookDetails] = useState({
    title: "",
    author: "",
    noofpages: "",
    ImgeUrl: "",
    price: "",
    discountPrice: "",
    abstract: "",
    publisher: "",
    language: "",
    isbn: "",
    category: "",
    uploadImages: [],
  });
  // console.log(bookdetails);
  // create state for url display
  const [preview, setPreview] = useState("");
  // console.log(preview);

  // create a state for preview list
  const [previewlist, setPreviewList] = useState([]);

  useEffect(() => {
    if (BookStatus == true) {
      getallBooks();
    } else if (purchaseStatus == true) {
      boughtBook();
    }
  }, [BookStatus]);


  function handleUsefromSession() {
    const user = JSON.parse(sessionStorage.getItem('user'))
    setUsers({ ...users, bio: user.bio, email: user.email, username: user.username, password: user.password, confirmPsd: user.password })
    console.log(users);

    if (user?.profile.includes('https://lh3.googleusercontent.com')) {
      setExitingImg(user.profile)
      console.log(exitingImg);

    } else {
      setExitingImg(`${SERVER_URL}/uploads/${user.profile}`)
      console.log(exitingImg);

    }
  }
  // upload images
  const handleUploadImages = (e) => {
    // create a array for upload 3 images to store
    const fileArray = bookdetails.uploadImages;
    fileArray.push(e.target.files[0]);
    setBookDetails({ ...bookdetails, uploadImages: fileArray });

    // console.log(e.target.files[0]);  //File {name: 'price.jpg', lastModified: 1764215855714, lastModifiedDate: Thu Nov 27 2025 09:27:35 GMT+0530 (India Standard Time), webkitRelativePath: '', size: 31675, …}
    const url = URL.createObjectURL(e.target.files[0]);
    // console.log(url);  //blob:http://localhost:5173/aea9298b-0ca8-41df-87e3-52179f81799e
    setPreview(url);
    const bookImgArray = previewlist;
    bookImgArray.push(url);
    setPreviewList(bookImgArray);
  };

  // reset functin
  const handleReset = () => {
    setBookDetails({
      title: "",
      author: "",
      noofpages: "",
      ImgeUrl: "",
      price: "",
      discountPrice: "",
      abstract: "",
      publisher: "",
      language: "",
      isbn: "",
      category: "",
      uploadImages: [],
    });
    setPreview("");
    setPreviewList([]);
  };

  // add button
  const handleSubmit = async () => {
    const {
      title, author, noofpages, ImgeUrl, price, discountPrice, abstract, publisher, language, isbn, category, uploadImages, } = bookdetails;
    if (title && author &&
      noofpages &&
      ImgeUrl &&
      price &&
      discountPrice &&
      abstract &&
      publisher &&
      language &&
      isbn &&
      category &&
      uploadImages.length > 0
    ) {
      // dp api call
      // create request header
      const reqHeader = {
        authorization: `Beare ${token}`,
      };

      const reqBody = new FormData();
      for (let key in bookdetails) {
        if (key != "uploadImages") {
          reqBody.append(key, bookdetails[key]);
        } else {
          bookdetails.uploadImages.forEach((item) => {
            reqBody.append("uploadImages", item);
          });
        }
      }

      try {
        const result = await addBookAPI(reqBody, reqHeader);
        console.log(result); // { data: {… }, status: 200, statusText: 'OK', headers: AxiosHeaders, config: {…}, …}
        if (result.status == 200) {
          toast.success(" Book added successfully");
          handleReset();
        } else if ((result.status = 409)) {
          toast.info(result.response.data);
          handleReset();
        } else {
          toast.error("Something went wrong");
          handleReset();
        }
      } catch (err) {
        console.log(err);
      }
      // toast.success("added field completely")
    } else {
      toast.warning("Enter the field completely");
    }
  };
  const handleProfileReset = () => {
    const data = JSON.parse(sessionStorage.getItem("user"));
    console.log(data);
    setUsers({
      ...users,
      bio: data.bio,
      email: data.email,
      password: data.password,
      confirmPsd: data.confirmPsd,
      username: data.username,
    });
    if (
      data.profile.includes(
        "https://lh3.googleusercontent.com/a/ACg8ocLWotbTp5xkEvlNXsdPyzvSuzP9HpvntGQpowBS9_s-rrb9J9fj=s96-c"
      )
    ) {
      setExitingImg(data.profile);
    } else {
      setExitingImg(`${SERVER_URL}/uplodes/${data.profile}`);
    }
  };

  const handleuserImg = (e) => {
    console.log(e.target.value);

    setUsers({ ...users, profile: e.target.files[0] });
    const url = URL.createObjectURL(e.target.files[0]);
    setPreviewUserImg(url);
    console.log(url);
  };


  const handleUpdate = async () => {
    const { bio, email, profile, password, confirmPsd, username } = users;
    const token = sessionStorage.getItem("token");

    const reqHeader = {
      authorization: `Beare ${token}`,
    };
    if (username && password && confirmPsd) {
      if (password == confirmPsd) {
        if (previewUserImg) {
          console.log("inside the overview");
          console.log(previewUserImg);

          const reqBody = new FormData();
          for (let key in users) {
            reqBody.append(key, users[key]);
          }
          const updated = await updateAdminAPI(reqBody, reqHeader);
          if (updated.status == 200) {
            sessionStorage.setItem("user", JSON.stringify(updated.data));
            setUsers(true);
            handleProfileReset();
          }
          console.log(updated);
        } else {
          console.log("inside the else");
          const updated = await updateAdminAPI(users, reqHeader);
          console.log(updated);

          sessionStorage.setItem("user", JSON.stringify(updated.data));
          setUsers(true);
          handleProfileReset();
        }
      } else {
        toast.warning("both password must be same");
      }
    }
  };



  const getallBooks = async () => {
    const token = sessionStorage.getItem("token");

    const reqHeader = {
      authorization: `Beare ${token}`,
    };
    try {
      const result = await getuserbooksAPI(reqHeader);
      console.log(result); //
      if (result.status == 200) {
        setallbook(result.data);
      }
    } catch (err) {
      console.log(err);
    }
  };

  const boughtBook = async () => {
    const token = sessionStorage.getItem("token");

    const reqHeader = {
      authorization: `Beare ${token}`,
    };
    try {
      const result = await boughtuserbooksAPI(reqHeader);
      console.log(result);
      if (result.status == 200) {
        setBoughtbook(result.data);
      }
    } catch (err) {
      console.log(err);
    }
  };

  const deleteBook = async (id) => {
    const token = sessionStorage.getItem("token");

    const reqHeader = {
      authorization: `Beare ${token}`,
    };
    try {
      const result = await deleteuserbooksAPI(id, reqHeader);
      console.log(result); // data success
      if (result.status == 200) {
        getallBooks();
      }
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div>
      <Header />
      <div style={{ height: "200px" }} className="bg-black mb-10"></div>

      <div
        style={{
          width: "200px",
          height: "200px",
          borderRadius: "50%",
          marginLeft: "70px",
          marginTop: "-170px",
        }}
        className="bg-white p-3"
      >
        <img
          src={
            previewUserImg
              ? previewUserImg
              : exitingImg
                ? exitingImg
                : "https://thumbs.dreamstime.com/b/avatar-profile-icon-flat-style-female-user-profile-vector-illustration-isolated-background-290614010.jpg"
          }
          alt=""
          style={{ width: "180px", height: "180px", borderRadius: "50%" }}
        />
      </div>

      {/* second */}
      <div className="md:flex justify-between px-20 mt-5">
        <div className="flex items-center">
          <h1 className="md:text-3xl text-2xl font-bold">UserName</h1>
          <FontAwesomeIcon
            icon={faCircleCheck}
            className="text-blue-400 ms-5"
          />
        </div>
        <button onClick={() => setmodalstatus(true)}>Edit</button>
      </div>
      <p className="md:px-20 my-3 text-justify">
        Lorem ipsum dolor sit amet consectetur, adipisicing elit. Dolores esse
        et praesentium officia sapiente! Illo quia accusantium quos dolor
        obcaecati, qui eum, ipsa sed molestias culpa nihil illum quam quo? Lorem
        ipsum dolor sit amet consectetur, adipisicing elit. Dolores esse et
        praesentium officia sapiente! Illo quia accusantium quos dolor
        obcaecati, qui eum, ipsa sed molestias culpa nihil illum quam quo?
      </p>

      {/* third */}
      <div className="md:px-40">
        {/* tabs */}
        <div className="flex items-center justify-center my-5">
          <p
            onClick={() => {
              setSellbookstatus(true);
              setbookstatus(false);
              setPurchasestatus(false);
            }}
            className={
              sellBooks
                ? "text-blue-700 p-4 border-gray-200 border-t border-1  border-r rounded cursor-pointer "
                : "p-4 border-b  border-gray-200 cursor-pointer "
            }
          >
            Sell Books
          </p>

          <p
            onClick={() => {
              setSellbookstatus(false);
              setbookstatus(true);
              setPurchasestatus(false);
            }}
            className={
              BookStatus
                ? "text-blue-700 p-4 border-gray-200 border-1 border-t border-r rounded cursor-pointer "
                : "p-4 border-b  border-gray-200 cursor-pointer "
            }
          >
            Book Status
          </p>
          <p
            onClick={() => {
              setSellbookstatus(false);
              setbookstatus(false);
              setPurchasestatus(true);
            }}
            className={
              purchaseStatus
                ? "text-blue-700 p-4 border-gray-200 border-t  border-1 border-r rounded cursor-pointer "
                : "p-4 border-b  border-gray-200 cursor-pointer "
            }
          >
            Purchase History
          </p>
        </div>

        {/* contents */}
        {/* book details */}
        <div>
          {sellBooks && (
            <div className="bg-gray-300 p-10 my-20 mx-5">
              <div className="text-center text-xl font-medium">
                Book Details{" "}
              </div>
              <div className=" md:grid grid-cols-2 mt-10 w-full">
                <div className="mb-3 px-4">
                  <input
                    type="text"
                    placeholder="Title"
                    className="w-full bg-white text-black placeholder-gray-500 p-2 rounded"
                    onChange={(e) =>
                      setBookDetails({ ...bookdetails, title: e.target.value })
                    }
                    value={bookdetails.title}
                  />
                </div>
                <div className="mb-3 px-3">
                  <input
                    type="text"
                    placeholder="Publisher"
                    className="w-full bg-white text-black placeholder-gray-500 p-2 rounded"
                    onChange={(e) =>
                      setBookDetails({
                        ...bookdetails,
                        publisher: e.target.value,
                      })
                    }
                    value={bookdetails.publisher}
                  />
                </div>
                <div className="mb-3 px-3 ">
                  <input
                    type="text"
                    placeholder="Author"
                    className="w-full bg-white text-black placeholder-gray-500 p-2 rounded"
                    onChange={(e) =>
                      setBookDetails({ ...bookdetails, author: e.target.value })
                    }
                    value={bookdetails.author}
                  />
                </div>
                <div className="mb-3 px-3 ">
                  <input
                    type="text"
                    placeholder="Language"
                    className="w-full bg-white text-black placeholder-gray-500 p-2 rounded"
                    onChange={(e) =>
                      setBookDetails({
                        ...bookdetails,
                        language: e.target.value,
                      })
                    }
                    value={bookdetails.language}
                  />
                </div>
                <div className="mb-3  px-3">
                  <input
                    type="text"
                    placeholder="No of pages"
                    className="w-full bg-white text-black placeholder-gray-500 p-2 rounded"
                    onChange={(e) =>
                      setBookDetails({
                        ...bookdetails,
                        noofpages: e.target.value,
                      })
                    }
                    value={bookdetails.noofpages}
                  />
                </div>
                <div className="mb-3  px-3">
                  <input
                    type="text"
                    placeholder="ISBN"
                    className="w-full bg-white text-black placeholder-gray-500 p-2 rounded"
                    onChange={(e) =>
                      setBookDetails({ ...bookdetails, isbn: e.target.value })
                    }
                    value={bookdetails.isbn}
                  />
                </div>
                <div className="mb-3  px-3">
                  <input
                    type="text"
                    placeholder="Image Url"
                    className="w-full bg-white text-black placeholder-gray-500 p-2 rounded"
                    onChange={(e) =>
                      setBookDetails({
                        ...bookdetails,
                        ImgeUrl: e.target.value,
                      })
                    }
                    value={bookdetails.ImgeUrl}
                  />
                </div>
                <div className="mb-3 flex items-center justify-center">
                  <label htmlFor="booking">
                    <input
                      type="file"
                      className="hidden"
                      id="booking"
                      onChange={(e) => handleUploadImages(e)}
                    />

                    {preview ? (
                      <img src={preview} style={{ width: "80px" }} alt="" />
                    ) : (
                      <img
                        src="https://cdn-icons-png.flaticon.com/512/4725/4725573.png"
                        style={{ width: "80px" }}
                        alt=""
                      />
                    )}
                  </label>
                </div>

                {preview && (
                  <div className="mb-3 flex items-center justify-center">
                    {previewlist.map((url) => (
                      <img
                        src={url}
                        width={"70px"}
                        height={"70px"}
                        alt=""
                        className="mx-2"
                      />
                    ))}
                  </div>
                )}

                {previewlist.length < 3 && (
                  <label htmlFor="booking">
                    <input
                      type="file"
                      className="hidden"
                      id="booking"
                      onChange={(e) => handleUploadImages(e)}
                    />

                    <FontAwesomeIcon
                      icon={faPlus}
                      className="fa-2x shadow ms-3 text-gray-900"
                    />
                  </label>
                )}

                <div className="mb-3  px-3">
                  <input
                    type="text"
                    placeholder="Category"
                    className="w-full bg-white text-black placeholder-gray-500 p-2 rounded"
                    onChange={(e) =>
                      setBookDetails({
                        ...bookdetails,
                        category: e.target.value,
                      })
                    }
                    value={bookdetails.category}
                  />
                </div>

                <div className="mb-3 px-3 ">
                  <input
                    type="text"
                    placeholder="Price"
                    className="w-full bg-white text-black placeholder-gray-500 p-2 rounded"
                    onChange={(e) =>
                      setBookDetails({ ...bookdetails, price: e.target.value })
                    }
                    value={bookdetails.price}
                  />
                </div>
                <div className="mb-3 px-3">
                  <input
                    type="text"
                    placeholder="Discount Price"
                    className="w-full bg-white text-black placeholder-gray-500 p-2 rounded"
                    onChange={(e) =>
                      setBookDetails({
                        ...bookdetails,
                        discountPrice: e.target.value,
                      })
                    }
                    value={bookdetails.discountPrice}
                  />
                </div>
                <div className="mb-3 px-3">
                  <input
                    type="text"
                    placeholder="Abstract"
                    className="w-full bg-white text-black placeholder-gray-500 p-2 rounded"
                    onChange={(e) =>
                      setBookDetails({
                        ...bookdetails,
                        abstract: e.target.value,
                      })
                    }
                    value={bookdetails.abstract}
                  />
                </div>
              </div>
              <div className="flex items-center justify-end bg-gray-200 p-3">
                <button
                  onClick={() => handleReset()}
                  className="py-2 px-3 rounded bg-gray-600 text-white"
                >
                  Reset{" "}
                </button>
                <button
                  onClick={() => handleSubmit()}
                  className="py-2 px-3 rounded bg-blue-600 text-white"
                >
                  Add
                </button>
              </div>
            </div>
          )}
        </div>

        {/* book status */}
        {BookStatus && (
          <div>
            {allbook.length > 0 ? (
              allbook.map((book) => (
                <div className="bg-gray-300 p-10 my-10  rounded">
                  <div className="md:grid grid-cols-2">
                    <div className="col-span-1  ">
                      <div className="px-3 ">
                        <h1 className="text-2xl font-Bold">{book.title}</h1>
                        <p>{book.author}</p>
                        <p className="text-xl text-blue-400">${book.price}</p>
                        <p className="text-justify">{book.abstract}</p>
                        <div className="flex mt-3">
                          {book.status === "pending" ? (
                            <img src="/pending.png" alt="Pending" width="100" />
                          ) : book.status === "Approved" ? (
                            <img
                              src="/approved.png"
                              alt="Approved"
                              width="170"
                            />
                          ) : null}
                        </div>
                      </div>
                    </div>

                    <div className=" px-4 mt-4  md:mt-0">
                      <div className="flex mt-3 justify-center">
                        <img src={book.ImgeUrl} alt="" className="w-full" />
                      </div>
                      <div className="flex mt-3 justify-end">
                        <button
                          className="text-white px-4 py-2  bg-red-800"
                          onClick={() => deleteBook(book?._id)}
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <p>No Books Found...</p>
            )}
          </div>
        )}

        {/* purcahsr history */}
        {purchaseStatus && (
          <div>
            {boghtbook.length > 0 ? (
              boghtbook.map((book) => (
                <div className="bg-gray-300 p-10 my-10  rounded">
                  <div className="md:grid grid-cols-2">
                    <div className="col-span-1  ">
                      <div className="px-3 ">
                        <h1 className="text-2xl font-Bold">{book.title}</h1>
                        <p>{book.author}</p>
                        <p className="text-xl text-blue-400">${book.price}</p>
                        <p className="text-justify">{book.abstract}</p>
                        <div className="flex mt-3">
                          <img src="/sold.png" alt="" width={"170px"} />
                        </div>
                      </div>
                    </div>

                    <div className=" px-4 mt-4  md:mt-0">
                      <div className="flex mt-3 justify-center">
                        <img
                          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSRj4sdB4WzBSmzvGLw0Xq6Njiihq7zaC3u-g&s"
                          alt=""
                          className="w-full"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <p> Np purchaes</p>
            )}
          </div>
        )}
      </div>
      {modalstatus && (
        <div className="fixed inset-0 flex items-center justify-center z-50">
          {/* Overlay */}
          <div
            className="fixed inset-0 bg-gray-500/75"
            onClick={() => setmodalstatus(false)}
          ></div>

          {/* Modal Box */}
          <div className="relative bg-white rounded shadow-lg w-[400px] h-[450px] z-50">
            {/* Modal Header */}
            <div className="bg-black text-white flex justify-between items-center px-4 py-2 rounded-t">
              <h2>Edit Profile Form</h2>
              <button
                onClick={() => setmodalstatus(false)}
                className="text-white"
              >
                <FontAwesomeIcon icon={faXmark} />
              </button>
            </div>

            {/* Modal Content */}
            <div className="m-4 p-2 flex flex-col">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4 items-center">
                <label htmlFor="adminPic" className="cursor-pointer">
                  <div className="w-32 h-32 rounded-full bg-gray-200 flex items-center justify-center overflow-hidden shadow-md">
                    {previewUserImg ? (
                      <img
                        src={previewUserImg}
                        alt="profile"
                        className="w-[180px] h-[180px] rounded-full mx-auto sm:mx-0"
                      />
                    ) : exitingImg ? (
                      <img
                        src={exitingImg}
                        alt="profile"
                        className="w-[180px] h-[180px] rounded-full mx-auto sm:mx-0"
                      />
                    ) : (
                      <FontAwesomeIcon
                        icon={faCircleUser}
                        className="text-gray-400 text-6xl"
                      />
                    )}
                    <input
                      onChange={(e) => handleuserImg(e)}
                      type="file"
                      className="hidden"
                      id="adminPic"
                    />
                  </div>
                </label>

                <input
                  type="text"
                  name="username"
                  placeholder="Username"
                  className="border border-gray-300 rounded px-3 py-2 w-full"
                  onChange={(e) =>
                    setUsers({ ...users, username: e.target.value })
                  }
                  value={users.username}
                />

                <input
                  type="password"
                  name="password"
                  placeholder="Password"
                  className="border border-gray-300 rounded px-3 py-2 w-full"
                  onChange={(e) =>
                    setUsers({ ...users, password: e.target.value })
                  }
                  value={users.password}
                />
              </div>

              <div className="grid grid-cols-1 gap-4 mb-4">
                <input
                  type="password"
                  name="confirmPassword"
                  placeholder="Confirm Password"
                  className="border border-gray-300 rounded px-3 py-2 w-full"
                  onChange={(e) =>
                    setUsers({ ...users, confirmPsd: e.target.value })
                  }
                  value={users.confirmPsd}
                />
              </div>

              <div className="flex justify-end gap-4">
                <button
                  type="button"
                  onClick={handleProfileReset}
                  className="bg-yellow-400 text-black px-6 py-2 rounded"
                >
                  Reset
                </button>

                <button onClick={handleUpdate}
                  type="button"
                  className="bg-green-700 text-white px-6 py-2 rounded"
                >
                  Update
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}

export default Profile;
