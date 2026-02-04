import React, { useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faUser } from '@fortawesome/free-solid-svg-icons'
import { Link } from 'react-router-dom'
import { faEye } from '@fortawesome/free-solid-svg-icons'
import { faEyeSlash } from '@fortawesome/free-solid-svg-icons'
import { toast } from 'react-toastify'
import { registerAPI } from '../Services/allAPI'
import { useNavigate } from 'react-router-dom'
import { loginAPI } from '../Services/allAPI'
import { GoogleLogin } from '@react-oauth/google';
// decoder jwt
import { jwtDecode } from 'jwt-decode'
import { googleloginAPI } from '../Services/allAPI'

function Auth({ register }) {
    const [UserInput, setuserInput] = useState({
        name: "",
        email: "",
        password: ""
    })
    console.log(UserInput);

    // condition rendering
    const [viewStatus, setviewStatus] = useState(false)

    // navigate
    const navigate = useNavigate()

    const handleRegister = async (e) => {
        e.preventDefault()
        console.log("inside HandleRegister");
        // destrusted
        const { name, email, password } = UserInput
        if (name && email && password) {
            // alert("Do api call")

            try {
                const res = await registerAPI(UserInput)
                console.log(res);    //{data:{username:'aman',email:"aman2123",password:"aman2123}}

                if (res.status == 200) {
                    toast.success("registion successfull.... plsease login")
                    navigate('/login')
                    setuserInput({
                        name: "",
                        email: "",
                        password: ""

                    })
                }
                else if (res.status == 409) {
                    toast.warning(res.response.data)
                    navigate('/login')
                    setuserInput({
                        name: "",
                        email: "",
                        password: ""

                    })

                }
                else {
                    toast.error("Something went wrong")
                    setuserInput({
                        name: "",
                        email: "",
                        password: ""

                    })
                }

            }
            catch (err) {
                console.log(err);

            }
            // toast.success('Do api call')
        }
        else {
            // alert("plsease fill the form")
            // use toast for alert
            toast.warning("plsease fill the form")
        }

    }

    const handleLogin = async (e) => {
        e.preventDefault()
        const { email, password } = UserInput
        if (email && password) {
            // toast.success('Do api call')

            const result = await loginAPI(UserInput)
            console.log(result);    //{data:{username:'aman',email:"aman2123",password:"aman2123}}
            setTimeout(() => {

                if (result.status == 200) {
                    toast.success('login successfull')
                    sessionStorage.setItem("user", JSON.stringify(result.data.user))
                    sessionStorage.setItem("token", result.data.token)

                    if (result.data.user.role == "admin") {
                        navigate('/admin-dashboard')
                    }
                    else {
                        navigate('/')
                    }
                }
            }, 2500)

        }
        else if (result.status == 401) {
            toast.warning(result.response.data)
            setuserInput({
                name: "",
                email: "",
                password: ""

            })

        }
        else if (result.status == 404) {
            toast.warning(result.response.data)
            setuserInput({
                name: "",
                email: "",
                password: ""

            })

        }

        else {
            toast.warning("Enter the form completely...")
            setuserInput({
                name: "",
                email: "",
                password: ""

            })
        }
    }

    // google digin decode
    const handleGoogleLogin = async (credentialResponse) => {
        const details = jwtDecode(credentialResponse.credential)
        console.log(details);  
      

        const result = await googleloginAPI({username:details.name, email:details.email, 
            password: "googlepswd", profile: details.profile })
        console.log(result);
        //{data: {…}, status: 200,  …} {token:tehhhbhgdbhdbhb}{user: bio:"bookstoreuser",email:"vyshnavir7707@gmail.com",password"https.....",role:"user",profile:"googlepsw"}

        setTimeout(() => {

            if (result.status == 200) {
                toast.success('login successfull')
                sessionStorage.setItem("user", JSON.stringify(result.data.user))
                sessionStorage.setItem("token", result.data.token)

                if (result.data.user.role == "Admin") {
                    navigate('/admin-dashboard')
                }
                else {
                    navigate('/')
                }
            }
        }, 2500)  // login successfull redirect to login page


    }
    return (
        <div className='flex flex-col min-h-screen justify-center w-full items-center
         bg-[url(/flower.png)]  bg-cover  ' style={{ height: "900px" }} >
            <div className='p-10'>
                <h1 className='text-3xl text-center font-bold'>BOOK STORE</h1>
                <div className='bg-black text-white p-5 my-5'>
                    <div
                        style={{ height: '100px', width: '100px', borderRadius: '50%' }}
                        className="flex flex-col items-center justify-center border border-white text-center mx-auto">
                        <FontAwesomeIcon icon={faUser} className='text-3xl' />
                    </div>
                    <h2 className='text-center text-xl'> {register ? "Register" : "Login"}</h2>

                    <form >
                        {register &&
                            <input type="text"
                                onChange={(e) => setuserInput({ ...UserInput, name: e.target.value })}
                                value={UserInput.name}
                                placeholder='User Name'
                                className='w-full bg-white 
                        rounded p-1 mt-4 placeholder-gray-500 my-3 text-gray-800' />}
                        <input type="text"
                            placeholder='email Id'
                            onChange={(e) => setuserInput({ ...UserInput, email: e.target.value })}
                            value={UserInput.email}
                            className='w-full bg-white 
                        rounded p-1 placeholder-gray-500 my-3 text-gray-800' />

                        <div className='relative w-full'>
                            <input type={viewStatus ? 'text' : 'password'}
                                placeholder='password'
                                onChange={(e) => setuserInput({ ...UserInput, password: e.target.value })}
                                value={UserInput.password}
                                className='w-full bg-white text-black rounded p-1 placeholder-gray-500 my-3 pr-10' />
                            {/* oncliking bind viewstatus */}


                            {
                                viewStatus ?
                                    <FontAwesomeIcon icon={faEyeSlash}
                                        className='text-gray-600 cursor-pointer absolute right-3 top-1/2 transform -translate-y-1/2'
                                        style={{ marginleft: "-30px" }}
                                        onClick={() => setviewStatus(!viewStatus)} />
                                    :
                                    <FontAwesomeIcon icon={faEye}
                                        className='text-gray-600 cursor-pointer absolute right-3 top-1/2 transform -translate-y-1/2'
                                        style={{ marginleft: "-30px" }}
                                        onClick={() => setviewStatus(!viewStatus)} />

                            }
                        </div>
                    </form>
                    <p className='text-yellow-500 text-xs text-left'>* Never share the password with others </p>
                    {
                        register ? <button
                            onClick={(e) => handleRegister(e)}
                            className='w-full bg-green-700 rounded p-2 text-white font-bold my-4'>Register
                        </button>

                            : <button onClick={(e)=>handleLogin(e)} className='w-full bg-green-700 rounded p-2 text-white font-bold my-4'>Login</button>
                    }

                    {
                        !register && <div>
                            <p>------------------------or--------------------------</p>
                            {/* google sigin */}
                            <GoogleLogin width={'520px'}
                                onSuccess={credentialResponse => {
                                    console.log(credentialResponse);
                                    handleGoogleLogin(credentialResponse)
                                }}
                                onError={() => {
                                    toast.error('Login Failed');
                                }}
                            />
                        </div>
                    }

                    {
                        register ?
                            <div>
                                <p className='text-center text-sm'>Are you a Already User?
                                    <Link to='/login' className='text-blue-300'>
                                        Register
                                    </Link></p>
                            </div>
                            :
                            <div>
                                <p className='text-center text-sm'>Are you a New User?
                                    <Link to='/register' className='text-blue-300'>
                                        Login
                                    </Link></p>
                            </div>
                    }


                </div>
            </div>


        </div>
    )
}

export default Auth
