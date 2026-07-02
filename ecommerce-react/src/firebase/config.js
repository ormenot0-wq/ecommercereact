import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// Configuración de Firebase
const firebaseConfig = {
  apiKey: "AIzaSyDyADH31XCDMF5vWWOckuFBhVzXI9kOLG0",
  authDomain: "urban-style-ecommerce.firebaseapp.com",
  projectId: "urban-style-ecommerce",
  storageBucket: "urban-style-ecommerce.firebasestorage.app",
  messagingSenderId: "887172456317",
  appId: "1:887172456317:web:7e1e5e9a3fd5d0ff86f614"
};

// Inicializar Firebase
const app = initializeApp(firebaseConfig);

// Inicializar Firestore
export const db = getFirestore(app);