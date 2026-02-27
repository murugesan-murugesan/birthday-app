import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getFirestore, collection, addDoc, doc, getDoc } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyANFSUDhQDcXpSeI7hPshaITSG6cktpRpU",
  authDomain: "birthday-app-b9bf9.firebaseapp.com",
  projectId: "birthday-app-b9bf9",
  storageBucket: "birthday-app-b9bf9.firebasestorage.app",
  messagingSenderId: "580793118442",
  appId: "1:580793118442:web:f06dc7da5eda3be1757193",
  measurementId: "G-3ZQDQD4PN0"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

let noTexts = ["No","Don't do this to me","Please no","Think again"];
let hoverCount = 0;

function showPage(id){
    document.querySelectorAll(".page").forEach(p=>p.classList.remove("active"));
    document.getElementById(id).classList.add("active");
}

window.submitForm = async function(){
    let name = document.getElementById("name").value;
    let wishesBy = document.getElementById("wishesBy").value;
    let dob = document.getElementById("dob").value;

    if(!name || !wishesBy || !dob){
        alert("Fill all fields!");
        return;
    }

    let docRef = await addDoc(collection(db, "birthdays"), {
        name,
        wishesBy,
        dob,
        createdAt: new Date()
    });

    alert("Your data verified ✅");

    let link = window.location.origin + window.location.pathname + "?id=" + docRef.id;

    document.getElementById("generatedLink").innerHTML =
    `<p>Share this link:</p>
     <a href="${link}" target="_blank">${link}</a><br><br>
     <a href="https://wa.me/?text=${link}" target="_blank">WhatsApp</a>`;

    document.getElementById("name").value="";
    document.getElementById("wishesBy").value="";
    document.getElementById("dob").value="";
}

window.yesClicked = function(){
    showPage("successPage");
}

window.onload = async function(){

    showPage("formPage"); // 🔥 Always start from first page

    const params = new URLSearchParams(window.location.search);
    const id = params.get("id");

    if(id){
        const docSnap = await getDoc(doc(db,"birthdays",id));
        if(docSnap.exists()){
            let data = docSnap.data();
            showPage("proposalPage");

            document.getElementById("birthdayHeading").innerText =
            "Happy Birthday " + data.name;

            document.getElementById("wishesByText").innerText =
            "Wishes By " + data.wishesBy;
        }
    }

    const noBtn = document.getElementById("noBtn");
    noBtn.addEventListener("mouseover",()=>{
        hoverCount++;
        noBtn.innerText = noTexts[hoverCount % noTexts.length];
        noBtn.style.left = Math.random()*60 + "px";
        noBtn.style.top = Math.random()*40 + "px";
    });
}