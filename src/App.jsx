
/*==============================================================================================*/
/*=====================================Principal components=====================================*/
/*==============================================================================================*/

import { UsersStore } from "./store/usersStore"
import { FactursTable } from "./tables/facturs"
import { UsersTable } from "./tables/users"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
const App = () => {
  return (
    <UsersStore>

      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-emerald-900 to-slate-900 p-4 md:p-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <Tabs defaultValue="Users" className="w-full  ">
            <TabsList className={'mx-auto mb-5 '}>
              <TabsTrigger value="Users">Personnes</TabsTrigger>
              <TabsTrigger value="Facture">Factures</TabsTrigger>
            </TabsList>
            <TabsContent value="Users"><UsersTable /> </TabsContent>
            <TabsContent value="Facture"><FactursTable /> </TabsContent>
          </Tabs>

        </div>
      </div >
    </UsersStore>
  )
}

export default App
