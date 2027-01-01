import React, { createContext, useEffect, useState } from "react";
import axios from "axios";
import { USER_API } from "../utils/constant";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    useEffect(() => 
    {
        const checkUser = async () => 
        {
            try {
                const res = await axios.get(`${USER_API}/me`, 
                {
                    withCredentials: true
                });

                if (res.data.success) {
                    setUser(res.data.user);
                }
            } catch (error) {
                setUser(null);
            } finally {
                setLoading(false);
            }
        };

        checkUser();
    }, []);

    const login = (userData) => {
        setUser(userData);
    };

    const logout = () => {
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, login, logout, loading }}>
            {children}
        </AuthContext.Provider>
    );
};