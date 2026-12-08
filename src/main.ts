import './style.css'

// Import functions
import { initializeApp } from "firebase/app";
import {
    getAuth,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    onAuthStateChanged,
    GoogleAuthProvider,
    signInWithPopup,
    signOut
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

const googleProvider = new GoogleAuthProvider();




/* === UI - Elementer */
const signInBtn = document.querySelector<HTMLButtonElement>("#sign-in-btn")
const registerBtn = document.querySelector<HTMLButtonElement>("#register-btn")
const finishRegisterBtn = document.querySelector<HTMLButtonElement>("#finish-register-btn")
const usernameInput = document.querySelector<HTMLInputElement>("#username-input")
const emailInput = document.querySelector<HTMLInputElement>("#email-input")
const passwordInput = document.querySelector<HTMLInputElement>("#password-input")
const signInGoogleBtn = document.querySelector<HTMLButtonElement>("#sign-in-google-btn")
const registerForm = document.querySelector<HTMLDivElement>("#register-form")
const logInOptions = document.querySelector<HTMLDivElement>("#log-in-options")
const registerOptions = document.querySelector<HTMLDivElement>("#register-options")
const logInTitle = document.querySelector<HTMLHeadingElement>("#log-in-title")
const registerTitle = document.querySelector<HTMLHeadingElement>("#register-title")
const stopRegisterBtn = document.querySelector<HTMLButtonElement>("#stop-register-btn")

let isSigningUp = false;



/* === Event listeners */
signInBtn?.addEventListener("click", authSignInWithEmail)
registerBtn?.addEventListener("click", showRegister)
finishRegisterBtn?.addEventListener("click", authRegisterWithEmail)
signInGoogleBtn?.addEventListener("click", authSignInWithGoogle)
stopRegisterBtn?.addEventListener("click", stopRegister)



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

    if (!email) {
        alert("Velg email")
        return
    }
    if (!password) {
        alert("Velg passord")
        return
    }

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

    if (!username) {
        alert("Velg brukernavn")
        return
    }
    if (username.length < 6) {
        alert("Brukernavn må være minst 6 tegn")
        return
    }
    if (!email) {
        alert("Velg email")
        return
    }
    if (!password) {
        alert("Velg passord")
        return
    }

    isSigningUp = true

    createUserWithEmailAndPassword(auth, email, password)
        .then((userCredential) => {

            // Signed up 
            addUserToDB(username)

        })
        .catch((error) => {
            console.error(error.message)
            isSigningUp = false
        });

    emailInput.value = ""
    passwordInput.value = ""
}



async function addUserToDB(username: string) {
    
    await setDoc(doc(db, "users", auth.currentUser!.uid), {
        username: username,
        createdAt: new Date(),
    }).catch((error) => {
        console.error(error.message)
    })

    isSigningUp = false
    window.location.href = "/user"
}




async function authSignInWithGoogle() {

    isSigningUp = true

    signInWithPopup(auth, googleProvider)
        .then((result) => {
            if (result.user.displayName) {
                addUserToDB(result.user.displayName)
            } else {

                signOut(auth).then(() => {
                    // Sign-out successful.
                }).catch((error) => {
                    console.error(error);
                });
            }
            
        }).catch((error) => {
            console.error(error)
        });
}



/* == UI-FUNKTIONS */
function showLoggedInView() {
    window.location.href = "/user"
}


function showRegister() {
    registerForm.style.display = "block"
    logInOptions.style.display = "none"
    registerOptions.style.display = "block"
    logInTitle.style.display = "none"
    registerTitle.style.display = "block"
}

function stopRegister() {
    registerForm.style.display = "none"
    logInOptions.style.display = "block"
    registerOptions.style.display = "none"
    logInTitle.style.display = "block"
    registerTitle.style.display = "none"
}
