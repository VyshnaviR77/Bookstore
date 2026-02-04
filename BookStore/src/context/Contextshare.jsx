import React, { createContext, useState } from 'react'

export const serachkeyContext = createContext() //{provider:provider component,consumes:consumes component}
export const adminProfileUpdateStatusContext=createContext()
function Contextshare({ children }) {
    const [serachkey, setSearchkey] = useState("")
    const [adminProfileUpdateStatus, setadminProfileUpdateStatus] = useState({})
    return (
        <adminProfileUpdateStatusContext.Provider value={{ adminProfileUpdateStatus, setadminProfileUpdateStatus }}>
            <serachkeyContext.Provider value={{ serachkey, setSearchkey }}>
                {
                    children
                }
            </serachkeyContext.Provider>
        </adminProfileUpdateStatusContext.Provider>
    )
}

export default Contextshare
