import React, { createContext, useState, useEffect, useRef } from 'react';
import { db } from '../firebase.js';
import { 
  doc, 
  setDoc, 
  onSnapshot, 
  updateDoc 
} from 'firebase/firestore';

export const RobotContext = createContext();

export function RobotProvider({ children }) {
  const [selectedRobot, setSelectedRobot] = useState(null);
  const [energyLevels, setEnergyLevels] = useState({
    'Bot 1': 85,
    'Bot 2': 90,
    'Bot 3': 95,
    'Bot 4': 89,
  });
  const [loading, setLoading] = useState(true);
  
  // Use ref to track if we're updating from Firestore (to prevent infinite loops)
  const isUpdatingFromFirestore = useRef(false);

  // Reference to the Firestore document
  const robotDataRef = doc(db, 'robotData', 'currentState');

  // Load from Firestore on mount and set up real-time listener
  useEffect(() => {
    // Fallback: show app after 3s even if Firestore never responds (e.g. network/permission)
    const fallback = setTimeout(() => setLoading(false), 3000);

    // Set up real-time listener for Firestore data
    const unsubscribe = onSnapshot(
      robotDataRef,
      (snapshot) => {
        clearTimeout(fallback);
        if (snapshot.exists()) {
          const data = snapshot.data();
          isUpdatingFromFirestore.current = true;
          
          if (data.selectedRobot !== undefined) {
            setSelectedRobot(data.selectedRobot);
          }
          if (data.energyLevels) {
            setEnergyLevels(data.energyLevels);
          }
          
          // Reset flag after a short delay to allow state updates to complete
          setTimeout(() => {
            isUpdatingFromFirestore.current = false;
          }, 100);
        } else {
          // If document doesn't exist, create it with default values
          const defaultData = {
            selectedRobot: null,
            energyLevels: {
              'Bot 1': 85,
              'Bot 2': 90,
              'Bot 3': 95,
              'Bot 4': 89,
            },
          };
          setDoc(robotDataRef, defaultData).then(() => {
            setSelectedRobot(defaultData.selectedRobot);
            setEnergyLevels(defaultData.energyLevels);
          });
        }
        setLoading(false);
      },
      (error) => {
        console.error('Error loading Firestore data:', error);
        clearTimeout(fallback);
        setLoading(false);
      }
    );

    // Cleanup listener on unmount
    return () => {
      clearTimeout(fallback);
      unsubscribe();
    };
  }, []);

  // Save to Firestore whenever robot changes (but not when updating from Firestore)
  useEffect(() => {
    if (!loading && !isUpdatingFromFirestore.current) {
      updateDoc(robotDataRef, {
        selectedRobot: selectedRobot,
      }).catch((error) => {
        console.error('Error updating selected robot:', error);
      });
    }
  }, [selectedRobot, loading]);

  // Save to Firestore whenever energy changes (but not when updating from Firestore)
  useEffect(() => {
    if (!loading && !isUpdatingFromFirestore.current) {
      updateDoc(robotDataRef, {
        energyLevels: energyLevels,
      }).catch((error) => {
        console.error('Error updating energy levels:', error);
      });
    }
  }, [energyLevels, loading]);

  const selectRobot = (botName) => {
    setSelectedRobot(botName);
  };

  const rechargeRobot = () => {
    if (selectedRobot) {
      setEnergyLevels((prev) => ({
        ...prev,
        [selectedRobot]: Math.min(100, prev[selectedRobot] + 20),
      }));
    }
  };

  const drainEnergy = () => {
    if (selectedRobot) {
      setEnergyLevels((prev) => ({
        ...prev,
        [selectedRobot]: Math.max(0, prev[selectedRobot] - 10),
      }));
    }
  };

  const value = {
    selectedRobot,
    selectRobot,
    energyLevels,
    rechargeRobot,
    drainEnergy,
    loading,
  };

  // Show loading state while data is being fetched
  if (loading) {
    return <div>Loading robot data...</div>;
  }

  return (
    <RobotContext.Provider value={value}>{children}</RobotContext.Provider>
  );
}
