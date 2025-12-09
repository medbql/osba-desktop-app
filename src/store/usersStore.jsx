import { useContext, createContext, useState, useEffect } from "react";


const UsersContetx = createContext({
  users: null,
  setUsers: () => { }
})

export const UsersStore = ({ children }) => {
  const [users, setUsers] = useState([]);
  useEffect(() => {
    (async () => {
      const response = await window.API.usersApis('All');
      setUsers(response.data)
    })();
  }, [])


  return (
    <UsersContetx.Provider value={{ users, setUsers }} >
      {children}
    </UsersContetx.Provider>
  )

}


export const usersData = () => useContext(UsersContetx);
