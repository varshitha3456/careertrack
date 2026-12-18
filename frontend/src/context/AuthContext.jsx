import { useEffect, useState } from "react";
import AuthContext from "./AuthContext.js";
import api from "../api/axios.js";

export const AuthProvider = ({ children }) => {

    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {

        const checkAuth = async () => {
            try {
                const response = await api.get("/auth/me");

                setUser(response.data.user);

            } catch {
                setUser(null);

            } finally {
                setLoading(false);
            }
        };

        checkAuth();

    }, []);

    const login = async (data) => {

        const response = await api.post("/auth/login", data);

        setUser(response.data.user);

        return response.data;
    };

    const register = async (data) => {

        const response = await api.post("/auth/register", data);

        setUser(response.data.user);

        return response.data;
    };

    const logout = async () => {

        await api.post("/auth/logout");

        setUser(null);
    };

    const updateSkills = async (skills) => {

        const response = await api.patch("/users/skills", {
            skills
        });

        setUser(response.data.user);

        return response.data;
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                loading,
                login,
                register,
                logout,
                updateSkills
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};