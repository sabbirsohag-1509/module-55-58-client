import React, { use } from 'react';
import { AuthContext } from './AuthContext';
import { Navigate, useLocation } from 'react-router';
import Loader from '../components/Loader/Loader';

const PrivateRoute = ({ children }) => {
    const { user, loading } = use(AuthContext);
    const location = useLocation();

    console.log("Private route ", loading)

    if (loading) {
    return <p className="text-center mt-10"><Loader></Loader></p>;
    }
    
    if (user) {
        return children;
   }


    return <Navigate state={location.pathname} to='/login' > { children }</Navigate>;
};

export default PrivateRoute;