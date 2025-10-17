import firebase from 'firebase/compat/app';
import 'firebase/compat/auth';
import 'firebase/compat/firestore';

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
firebase.initializeApp(config);
firebase.firestore().settings(settings);

export default conexion = firebase.firestore()
const auth = firebase.auth()
const googleAuthProvider = new firebase.auth.GoogleAuthProvider()

export {
    firebase,
    auth,
    googleAuthProvider,
}