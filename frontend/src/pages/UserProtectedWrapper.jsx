import React ,{useContext} from 'react';

import { userDataContext } from '../context/UserContext';

import { useNavigate } from 'react-router-dom';
const UserProtectedWrapper = ({ children }) => {

    const token=localStorage.getItem('token');
    const navigate = useNavigate();
    if (!token) {
        return <Navigate to="/login" />;
    }
    return (
        <>
        {children}
        </>
    )
};

export default UserProtectedWrapper;