console.log("TESTE");


import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {
    getAuth,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    GoogleAuthProvider,
    signInWithPopup,
    signOut
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

import {
    getFirestore,
    collection,
    addDoc,
    getDocs,
    onSnapshot
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCCd2oc_8L8lYBaxqVuPXMl-0DmP_8vTMA",
  authDomain: "meu-projeto-e3de1.firebaseapp.com",
  projectId: "meu-projeto-e3de1",
  storageBucket: "meu-projeto-e3de1.firebasestorage.app",
  messagingSenderId: "775679667832",
  appId: "1:775679667832:web:9ec9074dbca81d07d3478d",
  measurementId: "G-5XX1H8V40X"
};

// INICIALIZA FIREBASE
const appFB = initializeApp(firebaseConfig);
const auth = getAuth(appFB);
const db = getFirestore(appFB);

// Elementos
const email = document.getElementById("email");
const password = document.getElementById("password");
const signup = document.getElementById("signup");
const signin = document.getElementById("signin");
const googleBtn = document.getElementById("google-signin");
const signoutBtn = document.getElementById("signout");
const firestoreCard = document.getElementById("firestore-card");
const itemInput = document.getElementById("item-input");
const addItem = document.getElementById("add-item");
const fetchItems = document.getElementById("fetch-items");
const listenItems = document.getElementById("listen-items");
const stopListen = document.getElementById("stop-listen");
let unsubscribe = null;

// Auth State
import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
onAuthStateChanged(auth, user => {
    if (user) {
        firestoreCard.style.display = "block";
        signoutBtn.classList.remove("hidden");
    } else {
        firestoreCard.style.display = "none";
        signoutBtn.classList.add("hidden");
    }
});

// Criar conta
signup.addEventListener("click", async () => {
    await createUserWithEmailAndPassword(auth, email.value, password.value);
    alert("Conta criada!");
});

// Login
signin.addEventListener("click", async () => {
    await signInWithEmailAndPassword(auth, email.value, password.value);
    alert("Entrou!");
});

// Google
googleBtn.addEventListener("click", async () => {
    const provider = new GoogleAuthProvider();
    await signInWithPopup(auth, provider);
});

// Logout
signoutBtn.addEventListener("click", async () => { await signOut(auth); });

// Firestore adicionar
addItem.addEventListener("click", async () => {
    await addDoc(collection(db, "itens"), {
        texto: itemInput.value,
        criado: new Date()
    });
});

// Buscar
fetchItems.addEventListener("click", async () => {
    const snap = await getDocs(collection(db, "itens"));
    render(snap.docs.map(d => d.data()));
});

// Live
listenItems.addEventListener("click", () => {
    unsubscribe = onSnapshot(collection(db, "itens"), snap => {
        render(snap.docs.map(d => d.data()));
    });
    listenItems.classList.add("hidden");
    stopListen.classList.remove("hidden");
});

stopListen.addEventListener("click", () => {
    if (unsubscribe) unsubscribe();
    stopListen.classList.add("hidden");
    listenItems.classList.remove("hidden");
});

// Render
function render(lista) {
    document.getElementById("items-list").innerHTML =
        lista.map(i => `<p>${i.texto}</p>`).join("");
}
