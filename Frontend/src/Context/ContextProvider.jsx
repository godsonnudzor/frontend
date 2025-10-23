import React, { createContext } from 'react'


export const userContext = createContext()

const ContextProvider = ({ children }) => {
    const role = 'admin'; // Example role
    const authenticated = true; // Example authentication status
  return (
    <userContext.Provider value={{role, authenticated}}>
      {children}
    </userContext.Provider>
  )
}

export default ContextProvider