import { db } from "../LoginSignup/firebaseWeb";
import { collection, getDocs, getDoc, addDoc, updateDoc, deleteDoc, doc } from "firebase/firestore";

const menuCollectionRef = collection(db, "menu");

class MenuDataService {
  addMenuItem = (newItem) => {
    return addDoc(menuCollectionRef, newItem);
  };

  updateMenuItem = (id, updatedItem) => {
    const menuDoc = doc(db, "menu", id);
    return updateDoc(menuDoc, updatedItem);
  };

  deleteMenuItem = (id) => {
    const menuDoc = doc(db, "menu", id);
    return deleteDoc(menuDoc);
  };

  getAllMenuItems = () => {
    return getDocs(menuCollectionRef);
  };

  getMenuItem = (id) => {
    const menuDoc = doc(db, "menu", id);
    return getDoc(menuDoc);
  };
}

export default new MenuDataService();