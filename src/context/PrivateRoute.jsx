import React, { use } from 'react';
import { AuthContext } from './AuthContext';
import { Navigate } from 'react-router';

const PrivateRoute = ({ children }) => {
    const { user, loading } = use(AuthContext);


    if (loading) {
    return <p className="text-center mt-10">Loading...</p>;
    }
    
    if (user) {
        return children;
   }


    return <Navigate state={location.pathname} to='/login' > { children }</Navigate>;
};

export default PrivateRoute;