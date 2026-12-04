import './style.css'

// Import functions
import { initializeApp } from "firebase/app";
import {
    getAuth,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    onAuthStateChanged
} from "firebase/auth";

import {
    getFirestore,
    doc,
    setDoc
} from "firebase/firestore";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyAKszhPUAcpP5S0vTpk0omEbbkb6ixOxSY",
    authDomain: "innlogging-79a76.firebaseapp.com",
    projectId: "innlogging-79a76",
    storageBucket: "innlogging-79a76.firebasestorage.app",
    messagingSenderId: "307129143239",
    appId: "1:307129143239:web:c73ee5334cd709d16e13e2"
};



// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Cloud Firestore and get a reference to the service
const db = getFirestore(app);

const auth = getAuth(app);



/* === UI - Elementer */
const signInBtn = document.querySelector<HTMLButtonElement>("#sign-in-btn")
const registerBtn = document.querySelector<HTMLButtonElement>("#register-btn")
const usernameInput = document.querySelector<HTMLInputElement>("#username-input")
const emailInput = document.querySelector<HTMLInputElement>("#email-input")
const passwordInput = document.querySelector<HTMLInputElement>("#password-input")



let isSigningUp = false;



/* === Event listeners */
signInBtn?.addEventListener("click", authSignInWithEmail)
registerBtn?.addEventListener("click", authRegisterWithEmail)





/* === Run code */
onAuthStateChanged(auth, (user) => {
    
    if (user && !isSigningUp) {
        // User is signed in, see docs for a list of available properties
        // https://firebase.google.com/docs/reference/js/auth.user
        showLoggedInView()
    }
});





/* === Functions */
function authSignInWithEmail() {

    const email: string = emailInput.value
    const password: string = passwordInput.value

    signInWithEmailAndPassword(auth, email, password)
        .then((userCredential) => {

            // Signed in 
            const user = userCredential.user;

            showLoggedInView()
        })
        .catch((error) => {
            console.error(error.message)
        });

}



async function authRegisterWithEmail() {

    const username: string = usernameInput.value
    const email: string = emailInput.value
    const password: string = passwordInput.value

    isSigningUp = true

    createUserWithEmailAndPassword(auth, email, password)
        .then((userCredential) => {

            // Signed up 
            addUserToDB(username, email)

        })
        .catch((error) => {
            console.error(error.message)
            isSigningUp = false
        });

    emailInput.value = ""
    passwordInput.value = ""
}



async function addUserToDB(username: string, email: string) {
    
    await setDoc(doc(db, "users", auth.currentUser!.uid), {
        email: email,
        username: username,
        createdAt: new Date(),
    })

    isSigningUp = false
    window.location.href = "/user"
}




/* == UI-FUNKTIONS */
function showLoggedInView() {
    window.location.href = "/user"
}


