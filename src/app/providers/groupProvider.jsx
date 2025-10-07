import { createContext, useContext, useState } from "react";
const GroupContext = createContext();

export default function GroupProvider({ children }) {
  const [currentGroup, setCurrentGroup] = useState([]);
  return (
    <GroupContext.Provider value={{ currentGroup, setCurrentGroup }}>
      {children}
    </GroupContext.Provider>
  );
}

export const useGroup = () => {
  const context = useContext(GroupContext);
  if (!context) {
    throw new Error("useGroup must be used within a GroupProvider");
  }
  return context;
};
