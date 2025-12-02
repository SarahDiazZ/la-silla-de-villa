/*
 * getMenuItems() - Fetches all menu items from Firestore, sorted by order
 * getCurrentLocation() - Gets today's location from settings
 * getWeeklySchedule() - Gets the weekly schedule
 * submitContactForm() - Saves contact form submissions to Firestore 
 */

import { collection, getDocs, doc, getDoc, addDoc, query, orderBy, where } from 'firebase/firestore';
import { db } from './firebase';

// Get all menu items
export async function getMenuItems() {
  try {
    const menuRef = collection(db, 'menu');
    const q = query(menuRef, orderBy('order', 'asc'));
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
  } catch (error) {
    console.error('Error fetching menu items:', error);
    return [];
  }
}

// Get current location
export async function getCurrentLocation() {
  try {
    const locationRef = doc(db, 'settings', 'currentLocation');
    const docSnap = await getDoc(locationRef);
    
    if (docSnap.exists()) {
      return docSnap.data();
    }
    return null;
  } catch (error) {
    console.error('Error fetching location:', error);
    return null;
  }
}

// Get weekly schedule
export async function getWeeklySchedule() {
  try {
    const scheduleRef = collection(db, 'schedule');
    const q = query(scheduleRef, orderBy('dayOfWeek', 'asc'));
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
  } catch (error) {
    console.error('Error fetching schedule:', error);
    return [];
  }
}

// Submit contact form
export async function submitContactForm(formData) {
  try {
    const contactRef = collection(db, 'contactSubmissions');
    const docRef = await addDoc(contactRef, {
      ...formData,
      timestamp: new Date().toISOString(),
      status: 'new'
    });
    return { success: true, id: docRef.id };
  } catch (error) {
    console.error('Error submitting contact form:', error);
    return { success: false, error: error.message };
  }
}