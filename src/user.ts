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
    getDocs,
    deleteDoc,
    updateDoc,
    onSnapshot,
    query
} from "firebase/firestore";

import {
    getStorage,
    ref,
    uploadBytes
} from "firebase/storage";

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

const storage = getStorage();



/* === UI - Elementer */
const usernameText = document.querySelector<HTMLHeadingElement>("#username-text")
const signOutBtn = document.querySelector<HTMLButtonElement>("#sign-out-btn")
const dogNameInput = document.querySelector<HTMLInputElement>("#dog-name-input")
const dogBirthInput = document.querySelector<HTMLInputElement>("#dog-birth-input")
const dogBreedInput = document.querySelector<HTMLInputElement>("#dog-breed-input")
const addDogBtn = document.querySelector<HTMLButtonElement>("#add-dog-btn")
const dogsList = document.querySelector<HTMLUListElement>("#dogs-list")
const editDogForm = document.querySelector<HTMLFormElement>("#edit-dog-form")
const overlayEl = document.querySelector<HTMLDivElement>("#overlay")
const finishEditDogBtn = document.querySelector<HTMLButtonElement>("#finish-edit-dog-btn")
const newDogNameInput = document.querySelector<HTMLInputElement>("#new-dog-name-input")
const newDogBirthInput = document.querySelector<HTMLInputElement>("#new-dog-birth-input")
const newDogBreedInput = document.querySelector<HTMLInputElement>("#new-dog-breed-input")
const closeEditBtn = document.querySelector<HTMLButtonElement>("#close-edit-btn")
const dogNameCheckbox = document.querySelector<HTMLInputElement>("#dog-name-checkbox")
const dogBirthCheckbox = document.querySelector<HTMLInputElement>("#dog-birth-checkbox")
const dogBreedCheckbox = document.querySelector<HTMLInputElement>("#dog-breed-checkbox")
const deleteDogForm = document.querySelector<HTMLFormElement>("#delete-dog-form")
const finishDeleteDogBtn = document.querySelector<HTMLButtonElement>("#finish-delete-dog-btn")
const closeDeleteBtn = document.querySelector<HTMLButtonElement>("#close-delete-btn")

const testImageUploadBtn = document.querySelector<HTMLButtonElement>("#test-image-upload-btn")
const fileInput = document.querySelector<HTMLInputElement>("#file-input")

/* === Event listeners */
signOutBtn?.addEventListener("click", authSignOutWithEmail)
addDogBtn?.addEventListener("click", addDog)
document.body.addEventListener("click", buttonPressed)
finishEditDogBtn?.addEventListener("click", finishEditDog)
closeEditBtn?.addEventListener("click", closeEdit)
testImageUploadBtn?.addEventListener("click", uploadTestImage)
dogNameCheckbox?.addEventListener("change", showNewDogNameInput)
dogBirthCheckbox?.addEventListener("change", showNewDogBirthInput)
dogBreedCheckbox?.addEventListener("change", showNewDogBreedInput)
finishDeleteDogBtn?.addEventListener("click", finishDeleteDog)
closeDeleteBtn?.addEventListener("click", closeDelete)

/* === Variables */
let currentDogId: string | null = null



/* === Run code */
onAuthStateChanged(auth, (user) => {
    if (user) {
        console.log("logged in")
        showUsername()
        snapshots()
        loadDogs()
    } else {
        console.log("logged out")
        window.location.href = "/"
    }
});



async function snapshots() {
    const unsub = onSnapshot(doc(db, "users", auth.currentUser!.uid), (doc) => {
        console.log("Current data: ", doc.data());
        loadDogs()
    },
        (error) => {
            alert(error.message)
        });



    const q = query(collection(db, "users", auth.currentUser!.uid, "dogs"));
    const unsubscribe = onSnapshot(q, (querySnapshot) => {

        loadDogs()
    },
        (error) => {
            alert(error.message)
        });

}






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
    const dogBirth: Date = new Date(dogBirthInput.value)
    const dogBreed: string = dogBreedInput.value

    if (!dogName) {
        alert("Velg navn")
        return
    }
    if (!dogBirth) {
        alert("Velg fødtselsdato")
        return
    }
    if (!dogBreed) {
        alert("Velg rase")
        return
    }

    if (!verifyCorrectDate(dogBirth)) {
        return
    }

    await addDoc(collection(db, "users", auth.currentUser!.uid, "dogs"), {
        name: dogName,
        birthDate: dogBirth,
        breed: dogBreed
    });

    dogNameInput.value = ""
    dogBirthInput.value = null
    dogBreedInput.value = ""

    //loadDogs()
}



function verifyCorrectDate(date: Date): boolean {
    const today = new Date();

    if (date > today) {
        alert("Kan ikke velge fødtselsdato i fremtiden")
        return false
    }

    // Calculate year difference
    let age = today.getFullYear() - date.getFullYear();

    if (age > 50) {
        alert("Velg realistisk fødtselsdato")
        return false
    }

    return true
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
    let newHTML = ""
    
    const querySnapshot = await getDocs(collection(db, "users", auth.currentUser!.uid, "dogs"));
    querySnapshot.forEach((doc) => {

        const birthTimestamp = doc.get("birthDate");
        const birthDate: Date = birthTimestamp.toDate();

        const birthFormatted: string = birthDate.toLocaleDateString("nb-NO", {
            year: "numeric",
            month: "long",
            day: "numeric",
        });

        newHTML += `
        <div class="dog-div">
            <h2>${doc.get("name")}</h2>
            <p>Fødtselsdato: ${birthFormatted}</p>
            <p>Rase: ${doc.get("breed")}</p>
            <button class="edit-dog-btn" data-dog-id="${doc.id}">Rediger</button>
            <button class="delete-dog-btn" data-dog-id="${doc.id}">Slett</button>
        </div>
        `
    });

    dogsList.innerHTML = newHTML
}



async function buttonPressed(event: PointerEvent) {
    const targetElement = event.target as HTMLElement;
    if (targetElement.classList.contains("delete-dog-btn")) {
        deleteDog(targetElement.getAttribute("data-dog-id"))
    }
    if (targetElement.classList.contains("edit-dog-btn")) {
        editDog(targetElement.getAttribute("data-dog-id"))
    }
}


function editDog(dogId: string) {
    currentDogId = dogId

    editDogForm!.style.display = "block";
    overlayEl!.style.display = "block"

}

function deleteDog(dogId: string) {
    currentDogId = dogId

    deleteDogForm!.style.display = "block";
    overlayEl!.style.display = "block"
}

async function finishDeleteDog(event: PointerEvent) {
    event.preventDefault()

    if (!currentDogId) {
        return
    }

    await deleteDoc(doc(db, "users", auth.currentUser!.uid, "dogs", currentDogId));

    closeDelete(event)
    //loadDogs()
}

async function finishEditDog(event: PointerEvent) {
    event.preventDefault()

    if (!currentDogId) {
        return
    }

    const dogRef = doc(db, "users", auth.currentUser!.uid, "dogs", currentDogId);

    const updates: Record<string, any> = {};

    if (dogNameCheckbox.checked) {
        if (!newDogNameInput.value) {
            alert("Velg navn")
            return
        }
        updates.name = newDogNameInput.value;
    }

    if (dogBreedCheckbox.checked) {
        if (!newDogBreedInput.value) {
            alert("Velg rase")
            return
        }
        updates.breed = newDogBreedInput.value;
    }

    if (dogBirthCheckbox.checked) {
        if (!newDogBirthInput.value) {
            alert("Velg fødtselsdato")
            return
        }
        updates.birthDate = new Date(newDogBirthInput.value);
        if (!verifyCorrectDate(new Date(newDogBirthInput.value))) {
            return
        }
    }

    if (Object.keys(updates).length > 0) {
        await updateDoc(dogRef, updates);
    }

    closeEdit(event)

    //loadDogs()
}


function closeEdit(event: PointerEvent) {
    event.preventDefault()

    editDogForm!.style.display = "none";
    overlayEl!.style.display = "none"

    newDogNameInput.value = ""
    newDogBirthInput.value = null
    newDogBreedInput.value = ""

    dogNameCheckbox.checked = false
    dogBirthCheckbox.checked = false
    dogBreedCheckbox.checked = false

    newDogNameInput.style.display = "none"
    newDogBirthInput.style.display = "none"
    newDogBreedInput.style.display = "none"
}

function closeDelete(event: PointerEvent) {
    event.preventDefault()

    deleteDogForm!.style.display = "none";
    overlayEl!.style.display = "none"
}



function uploadTestImage() {
    const storageRef = ref(storage, 'some-child');

    const file = fileInput.files[0]

    // 'file' comes from the Blob or File API
    uploadBytes(storageRef, file).then((snapshot) => {
        console.log('Uploaded a blob or file!');
    });
}


function showNewDogNameInput() {
    if (dogNameCheckbox.checked) {
        newDogNameInput.style.display = "block"
    } else {
        newDogNameInput.style.display = "none"
    }
}
function showNewDogBirthInput() {
    if (dogBirthCheckbox.checked) {
        newDogBirthInput.style.display = "block"
    } else {
        newDogBirthInput.style.display = "none"
    }
}
function showNewDogBreedInput() {
    if (dogBreedCheckbox.checked) {
        newDogBreedInput.style.display = "block"
    } else {
        newDogBreedInput.style.display = "none"
    }
}