import { usersData } from "@/store/usersStore"
import { useState } from 'react'
import { createPortal } from 'react-dom'
import { Button } from '../components/ui/button.jsx'
import { X, Plus } from 'lucide-react'



export const FactursTable = () => {
  const { users } = usersData();
  const [salaries, setSalaries] = useState(
    users.map(user => ({
      user_id: user.id,
      salaire: ''
    }))
  )

  const handleSalaryChange = (e) => {
    const key = e.target.name.split('-')[1];

    setSalaries((prev) => {
      const temp = [...prev];
      temp[key].salaire = e.target.value;
      return [...temp]
    });
  }

  const saveFile = async () => {
    await window.API.save_dialog().then(async (res) => {
      res.length && await window.API.export_data(res, salaries)
    })
  }
  console.log(salaries)
  return (
    <>

      <div className="w-full h-[90%] overflow-hidden bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl p-6 md:p-8 mx-auto border border-white/20">
        <h2 className="text-2xl font-semibold text-white mb-6 flex items-center gap-2">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          Créer une nouvelle facture
        </h2>

        <div className="mb-6">
          <h3 className="text-lg font-medium text-emerald-200 mb-4">
            Définir les salaires des utilisateurs
          </h3>

          {users.length === 0 ? (
            <p className="text-emerald-300/70 text-center py-8">Aucun utilisateur disponible</p>
          ) : (
            <div className="bg-white/5 rounded-xl overflow-hidden">
              <table className="w-full">
                <thead>
                  <tr className="bg-white/5">
                    <th className="px-4 py-3 text-left text-xs font-semibold text-emerald-200 uppercase">Nom</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-emerald-200 uppercase">Prénom</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-emerald-200 uppercase">CIN</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-emerald-200 uppercase">RIB</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-emerald-200 uppercase">Salaire</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {users.map((user, idx) => (
                    <tr key={idx} className="hover:bg-white/5 transition-colors">
                      <td className="px-4 py-3 text-sm text-white">{user.NOM}</td>
                      <td className="px-4 py-3 text-sm text-emerald-100">{user.PRENOM}</td>
                      <td className="px-4 py-3 text-sm text-emerald-100 font-mono">{user.CIN}</td>
                      <td className="px-4 py-3 text-sm text-emerald-100 font-mono">{user.RIB}</td>
                      <td className="px-4 py-3">
                        <input
                          type="number"
                          name={`salaire-${idx}`}
                          value={salaries[idx].salaire}
                          onChange={handleSalaryChange}
                          placeholder="Entrer le salaire"
                          className="w-full px-3 py-2 bg-white/90 border border-emerald-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 text-gray-900"
                        />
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
            onClick={saveFile}
            className="px-6 py-2 bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-semibold rounded-xl hover:from-emerald-600 hover:to-teal-600 transition-all"
          >
            Créer la facture
          </Button>
        </div>
      </div>

    </>
  )
}
