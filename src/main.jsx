import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter, RouterProvider } from "react-router";
import RootLayout from './layout/RootLayout.jsx';
import Home from './components/Home/Home.jsx';
import AllProducts from './components/AllProducts/AllProducts.jsx';
import Register from './components/Register/Register.jsx';
import AuthProvider from './context/AuthProvider.jsx';
import LogIn from './components/LogIn/LogIn.jsx';
import MyProducts from './components/MyProducts/MyProducts.jsx';
import MyBids from './components/MyBids/MyBids.jsx';
import PrivateRoute from './context/PrivateRoute.jsx';
import CreateProducts from './components/CreateProducts/CreateProducts.jsx';
import ProductDetails from './components/ProductDetails/ProductDetails.jsx';



const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      {
        index: true,
        Component: Home
      },
      {
        path: '/allProducts',
        element: <PrivateRoute> <AllProducts></AllProducts></PrivateRoute>,
      },
      {
        path: '/register',
        Component: Register
      },
      {
        path: '/login',
        Component: LogIn
      },
      {
        path: '/myProducts',
        element: <MyProducts></MyProducts>,
      },
      {
        path: '/myBids',
        element: <PrivateRoute><MyBids></MyBids></PrivateRoute>
      },
      {
        path: '/createProducts',
        element: <PrivateRoute><CreateProducts></CreateProducts></PrivateRoute> 
      },
      {
        path: '/productsDetails/:id',
        loader: ({params}) => fetch(`http://localhost:3000/products/${params.id}`),
        element: <PrivateRoute><ProductDetails></ProductDetails></PrivateRoute> 
      }
    ]
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider> 
      <RouterProvider router={router} />
    </AuthProvider>
  </StrictMode>,
)
