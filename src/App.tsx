import { Routes, Route } from 'react-router-dom'
import SignIn from './auth/SignIn'
import SignUp from './auth/SignUp'
import AfterAuth from './auth/AfterAuth'
import Unauthorized from './auth/Unauthorized'
import HomePage from './pages/public/HomePage'
import { ProtectedRoute } from './auth/ProtectedRoute'
import PostLoginRedirect from './auth/PostLoginRedirect'
import DashboardLayout from './layout/DashboardLayout'
import RoleGuard from './auth/RoleGuard'
import SalesOrdersManagement from './pages/protected/SalesOrdersManagement'
import Index from './pages/protected/Index'
import ProductManagement from './pages/protected/ProductManagement'
import CustomersManagement from './pages/protected/CustomersManagement'
import SuppliersManagement from './pages/protected/SuppliersManagement'
import PurchaseOrdersManagement from './pages/protected/PurchaseOrdersManagement'
import UsersManagement from './pages/protected/UsersManagement'
import GRNManagement from './pages/protected/GRNManagement'
import InvoicesManagement from './pages/protected/InvoicesManagement'
// import { useAuth, useUser } from '@clerk/clerk-react'

export default function App() {
  // const { user, isSignedIn } = useUser()
  // console.log(user, user?.fullName, user?.primaryEmailAddress?.emailAddress, user?.id, isSignedIn)

  // const { userId, getToken, sessionId, isLoaded } = useAuth()
  // console.log(userId, getToken(), sessionId, isLoaded)

  // const { user, isLoaded } = useUser()
  // console.log(user, isLoaded);

  return (
    <>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/sign-in" element={<SignIn />} />
        <Route path="/sign-up" element={<SignUp />} />
        <Route path="/after-auth" element={
          <>
            <AfterAuth />
            <PostLoginRedirect />
          </>
        } />
        <Route path="/unauthorized" element={<Unauthorized />} />

        <Route element={ <ProtectedRoute /> }>

          <Route path='dashboard' element={
            <RoleGuard allowedRoles={['admin', 'sales', 'purchase','inventory']}>
              <DashboardLayout>
                <Index />
              </DashboardLayout>
            </RoleGuard>
          }>
          </Route>
          
          <Route path='products' element={ 
              <RoleGuard allowedRoles={['admin', 'sales', 'purchase','inventory']}>
                <DashboardLayout>
                  <ProductManagement />
                </DashboardLayout>
              </RoleGuard>
            }>
          </Route>

          <Route path='customers' element={ 
              <RoleGuard allowedRoles={['admin', 'sales']}>
                <DashboardLayout>
                  <CustomersManagement />
                </DashboardLayout>
              </RoleGuard> 
            }>
          </Route>
          
          <Route path='suppliers' element={ 
              <RoleGuard allowedRoles={['admin', 'purchase']}>
                <DashboardLayout>
                  <SuppliersManagement />
                </DashboardLayout>
              </RoleGuard> 
            }>
          </Route>

          <Route path='sales-orders' element={ 
              <RoleGuard allowedRoles={['admin', 'sales']}>
                <DashboardLayout>
                  <SalesOrdersManagement />
                </DashboardLayout>
              </RoleGuard>
            }>
          </Route>

          <Route path='purchase-orders' element={ 
              <RoleGuard allowedRoles={['admin', 'purchase']}>
                <DashboardLayout>
                  <PurchaseOrdersManagement />
                </DashboardLayout>
              </RoleGuard>
            }>
          </Route>

          <Route path='grns' element={ 
              <RoleGuard allowedRoles={['admin', 'purchase', 'inventory']}>
                <DashboardLayout>
                  <GRNManagement />
                </DashboardLayout>
              </RoleGuard>
            }>
          </Route>

          <Route path='invoices' element={ 
              <RoleGuard allowedRoles={['admin', 'sales']}>
                <DashboardLayout>
                  <InvoicesManagement />
                </DashboardLayout>
              </RoleGuard> 
            }>
          </Route>

          <Route path='users' element={ 
              <RoleGuard allowedRoles={['admin']}>
                <DashboardLayout>
                  <UsersManagement />
                </DashboardLayout>
              </RoleGuard> 
            }>
          </Route>

        </Route>

          

        {/* <Route element={ <ProtectedRoute /> }>
          <Route path='/sales' element={ 
            <RoleGuard allowedRoles={['admin']}>
              <DashboardLayout>
                 <UserManagement />
              </DashboardLayout>
            </RoleGuard> } >
          </Route>
        </Route> */}

        

        {/* 
          <Route element={ <ProtectedRoute />}>

                <Route path="sales" element={
                  <RoleRoute roles={['admin', 'sales']}>
                    <DashboardLayout>
                      <Sales />
                    </DashboardLayout>
                  </RoleRoute>
                } />

                <Route path="purchase-orders" element={
                  <RoleRoute roles={['admin', 'purchase']}>
                    <DashboardLayout>
                      <PurchaseOrders />
                    </DashboardLayout>
                  </RoleRoute>
                } />

          </Route>
        */}

        
      </Routes>
    </>
  )
}

/* 

  Children Props:                                       Access type: {children} ; no <children />
  <UserCreatedComponent>
    <UserCreatedComponent2 />
    <UserCreatedComponent3 />
  </UserCreatedComponent>

  Context:                                              Access type: useContext
  const contextName = createContext(value_in_object)
  <contextName.Provider value={value_in_object}>        // contextNamr = value_in_object  
    <ComponentA />                                      // let value = useContext(contextName)
    <ComponentB />
  </contextName.Provider> 

  Nested Routes:                                         Access type: Outlet in parent. child route path not start with /
  <Route path="/" element={}>
    <Route path="" element={}>    
    <Route path="" element={}>
  </Route>

*/


/* 
  a3ALJ4&fljk
*/