import './style.css'

// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import {
    getAuth,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword
} from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

import { getFirestore, addDoc, collection } from "firebase/firestore";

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


/* === Event listeners */
signInBtn?.addEventListener("click", authSignInWithEmail)
registerBtn?.addEventListener("click", authRegisterWithEmail)



/* === Run code */
showLoggedOutView()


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
            const errorCode = error.code;
            const errorMessage = error.message;
        });
}

function authRegisterWithEmail() {

    const email: string = emailInput.value
    const password: string = passwordInput.value

    createUserWithEmailAndPassword(auth, email, password)
        .then((userCredential) => {
            // Signed up 
            const user = userCredential.user;
            // ...
        })
        .catch((error) => {
            const errorCode = error.code;
            const errorMessage = error.message;
            // ..
        });

    emailInput.value = ""
    passwordInput.value = ""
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


const firstNameInp = document.querySelector<HTMLInputElement>("#first-name-inp");
const lastNameInp = document.querySelector<HTMLInputElement>("#last-name-inp");
const noOfDogsInp = document.querySelector<HTMLInputElement>("#no-of-dogs-inp");
const addToDbBtn = document.querySelector<HTMLButtonElement>("#add-to-db-btn");

addToDbBtn?.addEventListener("click", addToDb)


async function addToDb() {
    alert("click")
    const firstName: string = firstNameInp.value;
    const lastName: string = lastNameInp.value;
    const noOfDogs: number = Number(noOfDogsInp.value);

    await addDoc(collection(db, "users"), {
        firstName: firstName,
        lastName: lastName,
        noOfDogs: noOfDogs
    });
}
