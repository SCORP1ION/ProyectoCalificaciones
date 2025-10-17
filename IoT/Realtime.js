import firebase from 'firebase/compat/app';
import 'firebase/compat/database';

const settings = { timestampsInSnapshots: true, merge: true };
const config = {
    apiKey: "AIzaSyBF3UqbgZnf6a3NMsh0BdydHOD4Ay2qdP0",
    authDomain: "proyectocalificacionestv.firebaseapp.com",
    databaseURL: "https://proyectocalificacionestv-default-rtdb.firebaseio.com",
    projectId: "proyectocalificacionestv",
    storageBucket: "proyectocalificacionestv.firebasestorage.app",
    messagingSenderId: "383481239102",
    appId: "1:383481239102:web:7e6fe2f0c2af45fb47e36f",
    measurementId: "G-FY4GQG6XL6"
};

if(!firebase.app.length){
    firebase.initializeApp(config);
}

export default firebase;