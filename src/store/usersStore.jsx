import { useContext, createContext, useState, useEffect } from "react";


const UsersContetx = createContext({
  users: null,
  setUsers: () => { },
  reload: null,
  setReload: () => { }
})

export const UsersStore = ({ children }) => {
  const [users, setUsers] = useState([]);
  const [reload, setReload] = useState(true);

  useEffect(() => {
    if (reload) {
      (async () => {
        const response = await window.API.usersApis('All');
        setUsers(response.UsersData)
        setReload(!reload)
      })();

    }
  }, [reload]);


  return (
    <UsersContetx.Provider value={{ users, setUsers, reload, setReload }} >
      {children}
    </UsersContetx.Provider>
  )

}


export const usersData = () => useContext(UsersContetx);
