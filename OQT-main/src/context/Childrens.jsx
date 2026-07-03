/* eslint-disable no-unused-vars */

import React, {
  useCallback,
  useState,
  createContext,
  useContext,
  useEffect,
} from "react";

import { useAuth } from "./auth.jsx";
import { Base_URL } from "../Config.jsx";

const ChildrenContext = createContext(null);

export const ChildrenProvider = ({ children }) => {
  const { user } = useAuth();

  const [childrenList, setChildrenList] = useState([]);
  const [child, setChild] = useState();
  const [selectedChildID, setSelectedChildID] = useState(null);

  console.log(user);

  // Set Children List
  const setChildren = (data) => {
    setChildrenList(data);
  };

  // Set Single Child
  const setChildData = (data) => {
    setChild(data);
  };

  // Fetch Children
  const fetchChildrens = useCallback(
    async (setLoading) => {
      try {
        // Optional Loader
        console.log("Fetch Childrens", user);
        if (setLoading) {
          setLoading(true);
        }

        const response = await fetch(
          `${Base_URL}Guardian/getChildren?guardianId=${user?.userID}`,
        );

        if (response.ok) {
          const result = await response.json();
          console.log(result);
          setChildren(result?.data);
        }
      } catch (error) {
        console.log(error);
      } finally {
        // Optional Loader Stop
        if (setLoading) {
          setLoading(false);
        }
      }
    },
    [user?.userID],
  );

  // Fetch On Login
  useEffect(() => {
    if (user?.userType === "Guardian") {
      fetchChildrens();
    }
  }, [fetchChildrens, user?.userType]);

  // Auto Select First Child
  useEffect(() => {
    if (childrenList?.length > 0) {
      setSelectedChildID(childrenList[0].childrenID);
      setChildData(childrenList[0]);
    }
  }, [childrenList]);

  return (
    <ChildrenContext.Provider
      value={{
        child,
        childrenList,
        setChildren,
        setChildData,
        fetchChildrens,
        selectedChildID,
        setSelectedChildID,
      }}
    >
      {children}
    </ChildrenContext.Provider>
  );
};

export const useChildrens = () => useContext(ChildrenContext);
