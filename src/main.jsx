import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import App from './App.jsx'
import {createBrowserRouter,createRoutesFromElements,Route,RouterProvider} from 'react-router-dom'
import Home from './pages/Home.jsx'
import UserContextProvider from './context/UserContextProvider.jsx';
const router = createBrowserRouter(createRoutesFromElements(
 <Route path='/' element={<App />}>
    <Route index element={<Home />} /> 
    <Route path='home' element={<Home />} />
  </Route>
))

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <UserContextProvider>
    <RouterProvider router={router}/>
    </UserContextProvider>
  </StrictMode>,
)
