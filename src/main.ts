import './style.css'

// Import functions
import { initializeApp } from "firebase/app";
import {
    getAuth,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    onAuthStateChanged,
    signOut
} from "firebase/auth";

import { 
    getFirestore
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
const loggedOutView = document.querySelector<HTMLDivElement>("#logged-out-view")
const loggedInView = document.querySelector<HTMLDivElement>("#logged-in-view")
const signInBtn = document.querySelector<HTMLButtonElement>("#sign-in-btn")
const registerBtn = document.querySelector<HTMLButtonElement>("#register-btn")
const emailInput = document.querySelector<HTMLInputElement>("#email-input")
const passwordInput = document.querySelector<HTMLInputElement>("#password-input")
const signOutBtn = document.querySelector<HTMLButtonElement>("#sign-out-btn")



/* === Event listeners */
signInBtn?.addEventListener("click", authSignInWithEmail)
registerBtn?.addEventListener("click", authRegisterWithEmail)
signOutBtn?.addEventListener("click", authSignOutWithEmail)





/* === Run code */
onAuthStateChanged(auth, (user) => {
  if (user) {
    // User is signed in, see docs for a list of available properties
    // https://firebase.google.com/docs/reference/js/auth.user
    showLoggedInView()
  } else {
    // User is signed out
    showLoggedOutView()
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



function authRegisterWithEmail() {

    const email: string = emailInput.value
    const password: string = passwordInput.value

    createUserWithEmailAndPassword(auth, email, password)
        .then((userCredential) => {
            // Signed up 
            const user = userCredential.user;
        })
        .catch((error) => {
            console.error(error.message)
        });

    emailInput.value = ""
    passwordInput.value = ""
}


function authSignOutWithEmail() {
    signOut(auth).then(() => {
    // Sign-out successful.
    }).catch((error) => {
        console.error(error);
    });
}




/* == UI-FUNKTIONS */
function showLoggedInView() {
    loggedInView.style.display = "flex"
    loggedOutView.style.display = "none"
}

function showLoggedOutView() {
    if (loggedInView) {
        loggedInView.style.display = "none"

    }
    if (loggedOutView) {
        loggedOutView.style.display = "flex"
    }
}


