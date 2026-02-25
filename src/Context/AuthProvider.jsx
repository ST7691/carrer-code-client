import React, { useEffect, useState } from "react";
import { AuthContext } from "./AuthContext";
import {
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
} from "firebase/auth";
import { auth } from "../firebase/firebase.init";

const AuthProvider = ({ children }) => {
  // ✅ FIX HERE
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);

  // ----------sign up  fire base --------------------
  const createUser = (email, password) => {
    setLoading(true);
    return createUserWithEmailAndPassword(auth, email, password);
  };
  // ----------------sign in fire base ----------------------------
  const signIn = (email, password) => {
    setLoading(true);
    return signInWithEmailAndPassword(auth, email, password);
  };
  // sign in google----------
  const provider = new GoogleAuthProvider();
  const signInWithgooogle = () => {
    setLoading(true)
    return  signInWithPopup(auth,provider)
  }
  // ---------set observer --------------------
  useEffect(() => {
    const unSubcribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
      console.log("user in the auth state change", currentUser);
    });
    return () => {
      unSubcribe();
    };
  }, []);
    // -------------sign out------------------
    const signOutUser = () => {
        setLoading(true)
        return signOut(auth);
    }
  // -----------------auth info---------------
  const authInfo = {
    loading,
    user,
    createUser,
    signIn,
    signOutUser,
    signInWithgooogle,
  };

  return <AuthContext value={authInfo}>{children}</AuthContext>;
};

export default AuthProvider;
