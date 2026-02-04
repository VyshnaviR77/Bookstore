import SERVER_URL from "./Server_url";
import commanAPI from "./Common_api";

// register api

export const registerAPI = async (reqBody) => {
    return await commanAPI("POST", `${SERVER_URL}/register`, reqBody)
}

// login
export const loginAPI = async (reqBody) => {
    return await commanAPI("POST", `${SERVER_URL}/login`, reqBody)
}
// google login api
export const googleloginAPI = async (reqBody) => {
    return await commanAPI("POST", `${SERVER_URL}/google-login`, reqBody)
}
//-----------------------------user-------------------------------------------

// addbook
export const addBookAPI = async (reqBody, reqHeader) => {
    return await commanAPI("POST", `${SERVER_URL}/add-book`, reqBody, reqHeader)
}

// homebooks
export const homeBooksAPI = async () => {
    return await commanAPI("GET", `${SERVER_URL}/home-books`)
}
//--------------------------------------------------------------------------
// allbooks
export const allBooksAPI = async (serachkey,reqHeader) => {
    return await commanAPI("GET", `${SERVER_URL}/all-books?search=${serachkey}`,"",reqHeader)
}
//-------------------------------------------------------------
//get single book viewBook
export const ViewBookAPI = async (id,reqHeader) => {
    return await commanAPI("GET", `${SERVER_URL}/view-books/${id}`,"",reqHeader)
}

// get admin-book

export const getAdminBookAPI = async (reqHeader) => {
    return await commanAPI("GET", `${SERVER_URL}/admin-all-books`,"",reqHeader)
}

// approved book
export const approvedAdminBookAPI = async (id,reqHeader) => {
    return await commanAPI("PUT", `${SERVER_URL}/approved-admin-books/${id}`,"",reqHeader )
}

// get all user api
export const getAllUsersAPI = async (reqHeader) => {
    return await commanAPI("GET", `${SERVER_URL}/admin-users-books`, "", reqHeader)
}
// to add admin job

export const jobListAPI = async (reqBody,reqHeader) => {
    return await commanAPI("POST", `${SERVER_URL}/get-jobs`, reqBody, reqHeader)
}

// to display  and serach
export const ViewjobDetailsAPI = async (serachKey,reqHeader) => {
    return await commanAPI("GET", `${SERVER_URL}/jobsDetails?search=${serachKey}`,"",reqHeader)
}

// delete job
export const deletejobDetailsAPI = async (id,reqHeader) => {
    return await commanAPI("DELETE", `${SERVER_URL}/deleteJob/${id}`, "", reqHeader)
}

// apply job
export const applyJobAPI = async (reqBody, reqHeader) => {
    return await commanAPI("POST", `${SERVER_URL}/apply-job`, reqBody, reqHeader)
}
// apply job users 
export const getAllAppAPI = async ( reqHeader) => {
    return await commanAPI("GET", `${SERVER_URL}/all-applicants`, "", reqHeader)
}

// update admin
export const updateAdminAPI = async (reqBody,reqHeader) => {
    return await commanAPI("PUT", `${SERVER_URL}/updateAdmin`, reqBody, reqHeader)
}


export const getuserbooksAPI = async ( reqHeader) => {
    return await commanAPI("GET", `${SERVER_URL}/getUser-books`, "", reqHeader)
}

export const boughtuserbooksAPI = async ( reqHeader) => {
    return await commanAPI("GET", `${SERVER_URL}/user-bought-books`, "", reqHeader)
}
// delete user book
export const deleteuserbooksAPI = async ( id,reqHeader) => {
    return await commanAPI("DELETE", `${SERVER_URL}/Userdelete-book/${id}`, "", reqHeader)
}

//  api call to make payment

export const paymentAPI = async (reqBody, reqHeader) => {
    return await commanAPI("PUT", `${SERVER_URL}/make-payment`, reqBody, reqHeader)
}