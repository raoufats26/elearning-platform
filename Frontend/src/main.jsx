 import React from 'react'
 import ReactDOM from 'react-dom/client'
 import App from './App.jsx'
 import { createBrowserRouter, RouterProvider, } from "react-router-dom";
 import Password from './password.jsx'
 import Codepin from './codepin.jsx'
 import New from './newpsw'
 import './index.css';
 import { AdminHome } from './AdminHome.jsx';
 import Page from './chargerdecours.jsx';
 import Carde from './carde.jsx';
 import PageE from './Etudianthome.jsx';
 import { ProfHome } from './ProfHome.jsx';
import { ChargeTd } from './ChargeTd.jsx';
import Pagedevoir from './devoir.jsx';

 const router = createBrowserRouter([
   {
     path: "/",
     element: <App />,
   },
   {
     path: "/Codepin",
     element: <Codepin />,
   },
   {
     path: "/newpsw",
     element: <New />,
   },
   {
     path: "/password",
     element: <Password />,
   },
   {
     path: "/AdminHome",
     element: <AdminHome />,
   },
   {
     path: "/carde",
     element: <Carde/>,
   },
   {
     path: "/h/:id/:idmod",
     element: <Page/>,
   },
   { 
    path: "/etudiant/:id", 
    element: <PageE/>, 
  }, 
  { 
    path: "/devoir", 
    element: <Pagedevoir/>, 
  },
   {
     path: "/etudiant",
     element: <PageE/>,
   },
   {
     path: "/EtudiantHome",
     element: <PageE/>,
   },
   {
     path: "/ProfHome/:id",
     element: <ProfHome />,
   },
   {
    path: "/ChargeTd/:id/:idmod",
    element: <ChargeTd />,
  },
 ]);

 ReactDOM.createRoot(document.getElementById('root')).render(

   <React.StrictMode>
     {/* <App /> */}
     {/* <Provider store={store}> */}
     <RouterProvider router={router} >
       {/* <App/> */}
     </RouterProvider>
     {/* </Provider> */}
   </React.StrictMode>,
 )




