import { usersData } from "@/store/usersStore"
import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { Button } from '../components/ui/button.jsx'
import { ArrowDown, ClosedCaption, Plus, X } from 'lucide-react'

//Form Card components
const AddPerson = ({ isOpen, onClose, addUsers }) => {
  const [formData, setFormData] = useState({
    NOM: '',
    PRENOM: '',
    CIN: '',
    RIB: ''
  })
  const handleInputChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value
    })
    )
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const res = await window.API.usersApis('Insert', formData);
      console.log(res)

      if (res.status === 200) {
        addUsers(res.data)
      }
    } catch (error) {

    }
  }


  return isOpen ? createPortal(
    <div className='w-full h-full pt-10 fixed top-0 right-0 left-0 bottom-0 z-10'>
      {/* Form Card */}
      < div className=" w-1/2 bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl p-6 md:p-8 mx-auto border border-white/20">
        <h2 className="text-2xl font-semibold text-white mb-6 flex items-center gap-2">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
          </svg>
          Ajouter une personne
        </h2>

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div>
              <label className="block text-sm font-medium text-emerald-200 mb-2">Nom</label>
              <input
                type="text"
                name="NOM"
                placeholder="Entrez le nom"
                value={formData.NOM}
                onChange={handleInputChange}
                className="w-full px-4 py-3 bg-white/90 border border-purple-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all placeholder-gray-400 text-gray-900"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-emerald-200 mb-2">Prénom</label>
              <input
                type="text"
                name="PRENOM"
                placeholder="Entrez le prénom"
                value={formData.PRENOM}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 bg-white/90 border border-emerald-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all placeholder-gray-400 text-gray-900"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-emerald-200 mb-2">CIN</label>
              <input
                type="text"
                name="CIN"
                placeholder="Numéro CIN"
                value={formData.CIN}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 bg-white/90 border border-emerald-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all placeholder-gray-400 text-gray-900"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-emerald-200 mb-2">RIB</label>
              <input
                type="text"
                name="RIB"
                placeholder="Relevé d'identité bancaire"
                value={formData.RIB}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 bg-white/90 border border-emerald-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all placeholder-gray-400 text-gray-900"
              />
            </div>
          </div>
          <div className="w-full flex gap-5">
            <button
              type="submit"
              className="w-full md:w-auto px-8 py-3 bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-semibold rounded-xl hover:from-emerald-600 hover:to-teal-600 transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
            >
              <Plus />                 Ajouter
            </button>
            <div onClick={onClose} className="px-8 py-3 bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-semibold rounded-xl hover:from-emerald-600 hover:to-teal-600 transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl flex items-center justify-center gap-2" >
              <X />  close
            </div>
          </div>
        </form>
      </div>


    </div>
    , document.body) : null
}

/*
 * Users component 
 * showing users data 
 * import users data from xlsx file to database
 * add user  with form
 * delete user
 */
export const UsersTable = () => {
  const { users, setUsers, setReload } = usersData();
  const [isOpen, setIsOpen] = useState(false);

  const openFile = async () => {
    await window.API.open_dialog().then(async (res) => {
      if (res.length) {
        const response = await window.API.import_data(res[0]);
        response && setReload(true)
      }
    })
  }


  return (
    <>     <div className='w-full flex justify-between items-center'>
      <Button onClick={() => setIsOpen(!isOpen)}
        className="w-full mb-3 md:w-auto px-8 py-3 bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-semibold rounded-xl hover:from-emerald-600 hover:to-teal-600 transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl flex items-center justify-center gap-2">
        add
      </Button>
      <Button onClick={openFile}
        className="w-full mb-3 md:w-auto px-8 py-3 bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-semibold rounded-xl hover:from-emerald-600 hover:to-teal-600 transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl flex items-center justify-center gap-2">
        <ArrowDown />import
      </Button>


    </div>
      <AddPerson isOpen={isOpen} onClose={() => setIsOpen(!isOpen)} addUsers={(data) => setUsers((prev) => [...prev, data])} />

      {/* Table Card */}
      <div className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl overflow-hidden border border-white/20">
        <div className="px-6 py-4 border-b border-white/20">
          <h2 className="text-2xl font-semibold text-white flex items-center gap-2">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            Liste des personnes
            <span className="ml-auto text-sm font-normal text-emerald-200">
              {users.length} {users.length > 1 ? 'personnes' : 'personne'}
            </span>
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-white/5">
                <th className="px-6 py-4 text-left text-xs font-semibold text-emerald-200 uppercase tracking-wider">Nom</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-emerald-200 uppercase tracking-wider">Prénom</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-emerald-200 uppercase tracking-wider">CIN</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-emerald-200 uppercase tracking-wider">RIB</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {users.map((person, index) => (
                <tr key={index} className="hover:bg-white/5 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-white">{person.NOM}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-emerald-100">{person.PRENOM}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-emerald-100 font-mono">{person.CIN}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-emerald-100 font-mono">{person.RIB}</div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {users.length === 0 && (
          <div className="text-center py-16">
            <svg className="w-16 h-16 text-emerald-300/50 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            <p className="text-emerald-200 text-lg font-medium">Aucune personne ajoutée</p>
            <p className="text-emerald-300/70 text-sm mt-2">Utilisez le formulaire ci-dessus pour ajouter des personnes</p>
          </div>
        )}
      </div>

    </>
  )

}
