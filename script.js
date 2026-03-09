// BUTTON CLICK FUNCTION
window.clicked = function (name) {
  alert(name + " clicked!");
};

// SEARCH FUNCTION
window.searchFood = function (event) {
  if (event.key === "Enter") {
    alert("Search: " + event.target.value);
  }
};

import { initializeApp } from "https://www.gstatic.com/firebasejs/12.8.0/firebase-app.js";
import {
  getFirestore,
  collection,
  getDocs,
  query,
  
} from "https://www.gstatic.com/firebasejs/12.8.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyAS_I1txBrMxHy1Xt_OWfR4CL7EShSIYM0",
  authDomain: "new-product-b232a.firebaseapp.com",
  projectId: "new-product-b232a",
  storageBucket: "new-product-b232a.appspot.com",
  messagingSenderId: "578371960454",
  appId: "1:578371960454:web:721eff7af01fdb0045db07"
};
  // Initialize Firebase
  

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const q = collection(db, "product");

const querySnapshot = await getDocs(q);
let showData = document.getElementById("showData");
querySnapshot.forEach((doc) => {
  let data = doc.data();

showData.innerHTML += `
  <div class="bg-white shadow-md rounded-xl p-5">
    <img src="${data.imageUrl}" 
         class="w-64 h40-object-contain rounded-lg mb-3 mx-auto bg-gray-100"
         onerror="this.src='https://via.placeholder.com/300x200?text=No+Image'">

    <h2 class="text-xl font-bold text-blue-600">${data.hotel}</h2>
    <p><strong>Food:</strong> ${data.foodname}</p>
    <p><strong>Quantity:</strong> ${data.quantity}</p>
    <p><strong>Delivery Time:</strong> ${data.time}</p>
    <p><strong>Location:</strong> ${data.location}</p>
    <p class="text-green-600 font-bold">$${data.price}</p>
  </div>
`;
})