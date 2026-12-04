import './style.css'

// Import functions
import { initializeApp } from "firebase/app";
import {
    getAuth,
    onAuthStateChanged,
    signOut
} from "firebase/auth";

import {
    getFirestore,
    doc,
    getDoc,
    addDoc,
    collection,
    getDocs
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
const usernameText = document.querySelector<HTMLHeadingElement>("#username-text")
const signOutBtn = document.querySelector<HTMLButtonElement>("#sign-out-btn")
const dogNameInput = document.querySelector<HTMLInputElement>("#dog-name-input")
const dogAgeInput = document.querySelector<HTMLInputElement>("#dog-age-input")
const dogBreedInput = document.querySelector<HTMLInputElement>("#dog-breed-input")
const addDogBtn = document.querySelector<HTMLButtonElement>("#add-dog-btn")
const dogsList = document.querySelector<HTMLUListElement>("#dogs-list")


/* === Event listeners */
signOutBtn?.addEventListener("click", authSignOutWithEmail)
addDogBtn?.addEventListener("click", addDog)



/* === Run code */
onAuthStateChanged(auth, (user) => {
    if (user) {
        console.log("logged in")
        showUsername()
        loadDogs()
    } else {
        console.log("logged out")
        window.location.href = "/"
    }
});






/* === Functions */
function authSignOutWithEmail() {
    signOut(auth).then(() => {
        // Sign-out successful.
    }).catch((error) => {
        console.error(error);
    });
}



async function addDog() {
    const dogName: string = dogNameInput.value
    const dogAge: number = Number(dogAgeInput.value)
    const dogBreed: string = dogBreedInput.value

    await addDoc(collection(db, "users", auth.currentUser!.uid, "dogs"), {
        name: dogName,
        age: dogAge,
        breed: dogBreed
    });

    dogNameInput.value = ""
    dogAgeInput.value = null
    dogBreedInput.value = ""

    loadDogs()
}


/* == UI-FUNKTIONS */
async function showUsername() {
    // Path to the user in the database
    const docRef = doc(db, "users", auth.currentUser!.uid)

    // Get data from firestore
    const docSnap = await getDoc(docRef);

    if (docSnap.exists()) {
        usernameText.textContent = docSnap.data().username

    } else {
        console.log("No such document!");
    }
}




async function loadDogs() {
    dogsList.innerHTML = ""

    const querySnapshot = await getDocs(collection(db, "users", auth.currentUser!.uid, "dogs"));
    querySnapshot.forEach((doc) => {
        // doc.data() is never undefined for query doc snapshots
        console.log(doc.id, " => ", doc.data());
        dogsList.innerHTML += `
        <div class="dog-div">
            <h2>${doc.get("name")}</h2>
            <p>Alder: ${doc.get("age")}</p>
            <p>Rase: ${doc.get("breed")}</p>
        </div>
        `
    });
}