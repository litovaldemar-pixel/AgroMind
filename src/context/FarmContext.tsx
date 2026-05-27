import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useAuth } from './AuthContext';
import { db, handleFirestoreError, OperationType } from '../firebase';
import { doc, getDoc, setDoc } from 'firebase/firestore';

export interface FarmData {
  temperature: number;
  humidity: number;
  precipitation: number;
  crop: string;
  soil: string;
  phase: string;
  plantedDays: number;
}

interface FarmContextType {
  farmData: FarmData;
  updateFarmData: (data: Partial<FarmData>) => void;
}

const defaultFarmData: FarmData = {
  temperature: 30,
  humidity: 45,
  precipitation: 0,
  crop: 'Milho (Variedade Matuba)',
  soil: 'Franco-arenoso',
  phase: 'Fase Vegetativa',
  plantedDays: 30,
};

const FarmContext = createContext<FarmContextType | undefined>(undefined);

export function FarmProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const [farmData, setFarmData] = useState<FarmData>(() => {
    const saved = localStorage.getItem('agromind_farm_data');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse farm data from local storage', e);
      }
    }
    return defaultFarmData;
  });

  // Load from Firebase when user logs in
  useEffect(() => {
    if (!user) return;
    async function loadFarm() {
      try {
        const docRef = doc(db, 'users', user!.uid, 'farmData', 'default');
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          const data = docSnap.data() as FarmData;
          setFarmData(prev => ({ ...prev, ...data }));
        }
      } catch (err) {
        handleFirestoreError(err, OperationType.GET, `users/${user!.uid}/farmData/default`);
      }
    }
    loadFarm();
  }, [user]);

  const updateFarmData = (data: Partial<FarmData>) => {
    setFarmData((prev) => {
      const mergedObjects = { ...prev, ...data };
      if (user) {
        try {
          const docRef = doc(db, 'users', user.uid, 'farmData', 'default');
          setDoc(docRef, {
            ...mergedObjects,
            userId: user.uid,
            updatedAt: Date.now()
          }).catch(err => handleFirestoreError(err, OperationType.WRITE, `users/${user.uid}/farmData/default`));
        } catch (err) {
          console.error(err);
        }
      } else {
        localStorage.setItem('agromind_farm_data', JSON.stringify(mergedObjects));
      }
      return mergedObjects;
    });
  };

  return (
    <FarmContext.Provider value={{ farmData, updateFarmData }}>
      {children}
    </FarmContext.Provider>
  );
}

export function useFarm() {
  const context = useContext(FarmContext);
  if (context === undefined) {
    throw new Error('useFarm must be used within a FarmProvider');
  }
  return context;
}
