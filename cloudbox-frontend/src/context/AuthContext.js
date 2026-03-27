import React, {
    createContext,
    useState,
    useEffect
} from "react";

export const AuthContext =
    createContext();

function AuthProvider({
                          children
                      }) {

    const [user, setUser] =
        useState(null);

    /* LOAD USER FROM STORAGE */

    useEffect(() => {

        const savedUser =
            localStorage.getItem("user");

        if (savedUser) {

            setUser(
                JSON.parse(savedUser)
            );

        }

    }, []);

    /* LOGIN */

    const login = (
        role,
        name = "Demo User"
    ) => {

        const loggedUser = {

            name: name,
            role: role

        };

        setUser(loggedUser);

        localStorage.setItem(
            "user",
            JSON.stringify(loggedUser)
        );

    };

    /* LOGOUT */

    const logout = () => {

        setUser(null);

        localStorage.removeItem("user");

    };

    return (

        <AuthContext.Provider
            value={{
                user,
                login,
                logout
            }}
        >

            {children}

        </AuthContext.Provider>

    );

}

export default AuthProvider;