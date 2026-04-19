import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'

// Replace these with your real Firebase project values
const firebaseConfig = {
  apiKey: "AIzaSyDd9Rev56BmcuwSYaZzEF55j4Mb4Nsw9Ms",
  authDomain: "final-hackathon-23310.firebaseapp.com",
  projectId: "final-hackathon-23310",
  storageBucket: "final-hackathon-23310.firebasestorage.app",
  messagingSenderId: "937317066530",
  appId: "1:937317066530:web:69e2543604ae5c094e677b"
};

const app = initializeApp(firebaseConfig)
export const auth = getAuth(app)
export const db = getFirestore(app)
export default app  
