import { useState } from 'react'
import { createPortal } from 'react-dom'
import { Button } from './components/ui/button'
import { ArrowDown, ClosedCaption, X } from 'lucide-react'

//Form Card components
const AddPerson = ({ isOpen, onClose, children }) => {

  return isOpen ? createPortal(
    <div className='w-full h-full pt-10 fixed top-0 right-0 left-0 bottom-0 z-10'>
      <Button onClick={onClose}
        className="w-5 z-11 relative left-340 top-15 md:w-auto px-8 py-3 bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-semibold rounded-xl hover:from-emerald-600 hover:to-teal-600 transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
      >
        <X />
      </Button>
      {children}
    </div>
    , document.body) : null
}


/*==============================================================================================*/
/*=====================================Principal components=====================================*/
/*==============================================================================================*/

const App = () => {
  const [people, setPeople] = useState([])
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState({
    nom: '',
    prenom: '',
    cin: '',
    rib: ''
  })

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setPeople([...people, { ...formData, id: Date.now() }])
    setFormData({ nom: '', prenom: '', cin: '', rib: '' })
  }

  const handleDelete = (id) => {
    setPeople(people.filter(person => person.id !== id))
  }

  const openFile = async () => {
    await window.api.open_dialog().then((res) => {
      console.log(res)
    }).catch(err)
    {

      console.log(err)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-emerald-900 to-slate-900 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-3 tracking-tight">
            Gestion des Personnes
          </h1>
          <p className="text-emerald-200 text-lg">Ajoutez et gérez vos données personnelles</p>
        </div>



        <div className='w-full flex justify-between items-center'>
          <Button onClick={() => setIsOpen(!isOpen)}
            className="w-full mb-3 md:w-auto px-8 py-3 bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-semibold rounded-xl hover:from-emerald-600 hover:to-teal-600 transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl flex items-center justify-center gap-2">
            add
          </Button>
          <Button onClick={openFile}
            className="w-full mb-3 md:w-auto px-8 py-3 bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-semibold rounded-xl hover:from-emerald-600 hover:to-teal-600 transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl flex items-center justify-center gap-2">
            <ArrowDown />import
          </Button>


        </div>
        <AddPerson isOpen={isOpen} onClose={() => setIsOpen(!isOpen)} >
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
                    name="nom"
                    placeholder="Entrez le nom"
                    value={formData.nom}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 bg-white/90 border border-purple-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all placeholder-gray-400 text-gray-900"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-emerald-200 mb-2">Prénom</label>
                  <input
                    type="text"
                    name="prenom"
                    placeholder="Entrez le prénom"
                    value={formData.prenom}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 bg-white/90 border border-emerald-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all placeholder-gray-400 text-gray-900"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-emerald-200 mb-2">CIN</label>
                  <input
                    type="text"
                    name="cin"
                    placeholder="Numéro CIN"
                    value={formData.cin}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 bg-white/90 border border-emerald-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all placeholder-gray-400 text-gray-900"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-emerald-200 mb-2">RIB</label>
                  <input
                    type="text"
                    name="rib"
                    placeholder="Relevé d'identité bancaire"
                    value={formData.rib}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 bg-white/90 border border-emerald-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all placeholder-gray-400 text-gray-900"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full md:w-auto px-8 py-3 bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-semibold rounded-xl hover:from-emerald-600 hover:to-teal-600 transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                Ajouter
              </button>
            </form>
          </div>

        </AddPerson>

        {/* Table Card */}
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl overflow-hidden border border-white/20">
          <div className="px-6 py-4 border-b border-white/20">
            <h2 className="text-2xl font-semibold text-white flex items-center gap-2">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              Liste des personnes
              <span className="ml-auto text-sm font-normal text-emerald-200">
                {people.length} {people.length > 1 ? 'personnes' : 'personne'}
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
                  <th className="px-6 py-4 text-left text-xs font-semibold text-emerald-200 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {people.map((person, index) => (
                  <tr key={person.id} className="hover:bg-white/5 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-white">{person.nom}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-emerald-100">{person.prenom}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-emerald-100 font-mono">{person.cin}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-emerald-100 font-mono">{person.rib}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <button
                        onClick={() => handleDelete(person.id)}
                        className="text-red-400 hover:text-red-300 transition-colors p-2 hover:bg-red-500/10 rounded-lg"
                        title="Supprimer"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {people.length === 0 && (
            <div className="text-center py-16">
              <svg className="w-16 h-16 text-emerald-300/50 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              <p className="text-emerald-200 text-lg font-medium">Aucune personne ajoutée</p>
              <p className="text-emerald-300/70 text-sm mt-2">Utilisez le formulaire ci-dessus pour ajouter des personnes</p>
            </div>
          )}
        </div>
      </div>
    </div >
  )
}

export default App
