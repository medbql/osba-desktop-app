import { usersData } from "@/store/usersStore"
import { useState } from 'react'
import { createPortal } from 'react-dom'
import { Button } from '../components/ui/button.jsx'
import { X, Plus } from 'lucide-react'

const CreateFacture = ({ isOpen, onClose, children }) => {
  return isOpen ? createPortal(
    <div className='w-full h-full pt-10 fixed top-0 right-0 left-0 bottom-0 z-10 bg-black/50'>
      <Button onClick={onClose}
        className="w-5 z-11 relative left-340 top-15 md:w-auto px-8 py-3 bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-semibold rounded-xl hover:from-emerald-600 hover:to-teal-600 transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
      >
        <X />
      </Button>
      {children}
    </div>
    , document.body) : null
}

export const FactursTable = () => {
  const { users } = usersData();
  const [isOpen, setIsOpen] = useState(false);
  const [selectedUsers, setSelectedUsers] = useState([]);
  const [salaries, setSalaries] = useState({});
  const [factures, setFactures] = useState([]);

  const handleUserCheckbox = (userId) => {
    if (selectedUsers.includes(userId)) {
      setSelectedUsers(selectedUsers.filter(id => id !== userId));
      const newSalaries = { ...salaries };
      delete newSalaries[userId];
      setSalaries(newSalaries);
    } else {
      setSelectedUsers([...selectedUsers, userId]);
      setSalaries({ ...salaries, [userId]: '' });
    }
  }

  const handleSalaryChange = (userId, value) => {
    setSalaries({ ...salaries, [userId]: value });
  }

  const handleCreateFacture = () => {
    if (selectedUsers.length === 0) {
      alert('Veuillez sélectionner au moins un utilisateur');
      return;
    }

    const factureData = selectedUsers.map(userId => {
      const user = users.find(u => u.id === userId);
      return {
        userId: userId,
        nom: user.NOM,
        prenom: user.PRENOM,
        cin: user.CIN,
        rib: user.RIB,
        salaire: salaries[userId] || 0
      };
    });

    const newFacture = {
      id: Date.now(),
      date: new Date().toLocaleDateString('fr-FR'),
      users: factureData,
      total: factureData.reduce((sum, item) => sum + parseFloat(item.salaire || 0), 0)
    };

    setFactures([...factures, newFacture]);
    setSelectedUsers([]);
    setSalaries({});
    setIsOpen(false);
  }

  return (
    <>
      <div className='w-full flex justify-between items-center'>
        <Button onClick={() => setIsOpen(!isOpen)}
          className="w-full mb-3 md:w-auto px-8 py-3 bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-semibold rounded-xl hover:from-emerald-600 hover:to-teal-600 transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl flex items-center justify-center gap-2">
          <Plus /> Créer une facture
        </Button>
      </div>

      <CreateFacture isOpen={isOpen} onClose={() => setIsOpen(!isOpen)} >
        <div className="w-4/5 max-h-[80vh] overflow-y-auto bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl p-6 md:p-8 mx-auto border border-white/20">
          <h2 className="text-2xl font-semibold text-white mb-6 flex items-center gap-2">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            Créer une nouvelle facture
          </h2>

          <div className="mb-6">
            <h3 className="text-lg font-medium text-emerald-200 mb-4">
              Sélectionner les utilisateurs
            </h3>
            
            {users.length === 0 ? (
              <p className="text-emerald-300/70 text-center py-8">Aucun utilisateur disponible</p>
            ) : (
              <div className="bg-white/5 rounded-xl overflow-hidden">
                <table className="w-full">
                  <thead>
                    <tr className="bg-white/5">
                      <th className="px-4 py-3 text-left text-xs font-semibold text-emerald-200 uppercase">
                        <input
                          type="checkbox"
                          checked={selectedUsers.length === users.length && users.length > 0}
                          onChange={() => {
                            if (selectedUsers.length === users.length) {
                              setSelectedUsers([]);
                              setSalaries({});
                            } else {
                              const allIds = users.map(u => u.id);
                              setSelectedUsers(allIds);
                              const newSalaries = {};
                              allIds.forEach(id => newSalaries[id] = '');
                              setSalaries(newSalaries);
                            }
                          }}
                          className="w-4 h-4 rounded border-emerald-300"
                        />
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-emerald-200 uppercase">Nom</th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-emerald-200 uppercase">Prénom</th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-emerald-200 uppercase">CIN</th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-emerald-200 uppercase">RIB</th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-emerald-200 uppercase">Salaire</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10">
                    {users.map((user) => (
                      <tr key={user.id} className={`hover:bg-white/5 transition-colors ${selectedUsers.includes(user.id) ? 'bg-emerald-500/10' : ''}`}>
                        <td className="px-4 py-3">
                          <input
                            type="checkbox"
                            checked={selectedUsers.includes(user.id)}
                            onChange={() => handleUserCheckbox(user.id)}
                            className="w-4 h-4 rounded border-emerald-300"
                          />
                        </td>
                        <td className="px-4 py-3 text-sm text-white">{user.NOM}</td>
                        <td className="px-4 py-3 text-sm text-emerald-100">{user.PRENOM}</td>
                        <td className="px-4 py-3 text-sm text-emerald-100 font-mono">{user.CIN}</td>
                        <td className="px-4 py-3 text-sm text-emerald-100 font-mono">{user.RIB}</td>
                        <td className="px-4 py-3">
                          {selectedUsers.includes(user.id) && (
                            <input
                              type="number"
                              value={salaries[user.id] || ''}
                              onChange={(e) => handleSalaryChange(user.id, e.target.value)}
                              placeholder="Salaire"
                              className="w-full px-3 py-2 bg-white/90 border border-emerald-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 text-gray-900"
                            />
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          <div className="flex justify-end gap-4">
            <Button
              onClick={() => setIsOpen(false)}
              className="px-6 py-2 bg-gray-500 text-white rounded-xl hover:bg-gray-600 transition-all"
            >
              Annuler
            </Button>
            <Button
              onClick={handleCreateFacture}
              disabled={selectedUsers.length === 0}
              className="px-6 py-2 bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-semibold rounded-xl hover:from-emerald-600 hover:to-teal-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Créer la facture
            </Button>
          </div>
        </div>
      </CreateFacture>

      {/* Factures List */}
      <div className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl overflow-hidden border border-white/20">
        <div className="px-6 py-4 border-b border-white/20">
          <h2 className="text-2xl font-semibold text-white flex items-center gap-2">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            Liste des factures
            <span className="ml-auto text-sm font-normal text-emerald-200">
              {factures.length} {factures.length > 1 ? 'factures' : 'facture'}
            </span>
          </h2>
        </div>

        <div className="p-6">
          {factures.length === 0 ? (
            <div className="text-center py-16">
              <svg className="w-16 h-16 text-emerald-300/50 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <p className="text-emerald-200 text-lg font-medium">Aucune facture créée</p>
              <p className="text-emerald-300/70 text-sm mt-2">Utilisez le bouton ci-dessus pour créer une facture</p>
            </div>
          ) : (
            <div className="space-y-6">
              {factures.map((facture) => (
                <div key={facture.id} className="bg-white/5 rounded-xl p-6 border border-white/10">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-lg font-semibold text-white">
                      Facture #{facture.id}
                    </h3>
                    <span className="text-emerald-200 text-sm">{facture.date}</span>
                  </div>
                  
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="bg-white/5">
                          <th className="px-4 py-2 text-left text-xs font-semibold text-emerald-200 uppercase">Nom</th>
                          <th className="px-4 py-2 text-left text-xs font-semibold text-emerald-200 uppercase">Prénom</th>
                          <th className="px-4 py-2 text-left text-xs font-semibold text-emerald-200 uppercase">CIN</th>
                          <th className="px-4 py-2 text-left text-xs font-semibold text-emerald-200 uppercase">RIB</th>
                          <th className="px-4 py-2 text-right text-xs font-semibold text-emerald-200 uppercase">Salaire</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5">
                        {facture.users.map((user, idx) => (
                          <tr key={idx} className="hover:bg-white/5">
                            <td className="px-4 py-2 text-sm text-white">{user.nom}</td>
                            <td className="px-4 py-2 text-sm text-emerald-100">{user.prenom}</td>
                            <td className="px-4 py-2 text-sm text-emerald-100 font-mono">{user.cin}</td>
                            <td className="px-4 py-2 text-sm text-emerald-100 font-mono">{user.rib}</td>
                            <td className="px-4 py-2 text-sm text-emerald-100 text-right font-semibold">{parseFloat(user.salaire).toFixed(2)} DH</td>
                          </tr>
                        ))}
                      </tbody>
                      <tfoot>
                        <tr className="bg-emerald-500/10 border-t-2 border-emerald-400">
                          <td colSpan="4" className="px-4 py-3 text-right text-sm font-bold text-white">Total:</td>
                          <td className="px-4 py-3 text-right text-sm font-bold text-emerald-300">{facture.total.toFixed(2)} DH</td>
                        </tr>
                      </tfoot>
                    </table>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  )
}
