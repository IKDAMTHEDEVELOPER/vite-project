import React, { createContext, usestate} from 'react'

export let KeleContext = createContext()
function UseContext({children}) {
  return (
   <KeleContext.Provider value={{myTheme,setTheme}}>
        {children}
   </KeleContext.Provider>
  )
}

export default UseContext