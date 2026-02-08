import { initializeApp } from "https://www.gstatic.com/firebasejs/11.2.0/firebase-app.js";
import { getFirestore, collection, addDoc, onSnapshot, query, orderBy, serverTimestamp } from "https://www.gstatic.com/firebasejs/11.2.0/firebase-firestore.js";

const config = {
    apiKey: "AIzaSyCGukPc7KbrQmuvOGIpOFSJISYT3F1zTCo",
    projectId: "maria-portfolio-2ab85",
    appId: "1:709217928245:web:fadc6868b71f72269c9d7c"
};

const app = initializeApp(config);
const db = getFirestore(app);
const col = collection(db, 'guestbook');

// Send Message
document.getElementById('msg-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = document.getElementById('name').value;
    const msg = document.getElementById('message').value;
    const status = document.getElementById('status');

    if (!name || !msg) return;

    try {
        await addDoc(col, { user: name, text: msg, timestamp: serverTimestamp() });
        e.target.reset();
        status.innerText = "Sent.";
        status.style.color = "lightgreen";

        // Remove status after a moment
        setTimeout(() => status.innerText = "", 3000);
    } catch (err) {
        console.error(err);
        status.innerText = "Error: " + err.message;
        status.style.color = "red";
    }
});

// Load Messages
onSnapshot(query(col, orderBy('timestamp', 'desc')), (snap) => {
    const list = document.getElementById('msg-list');
    list.innerHTML = "";
    snap.forEach(doc => {
        const d = doc.data();
        // Safe rendering
        const safeUser = d.user ? d.user.replace(/</g, "&lt;") : 'Anon';
        const safeText = d.text ? d.text.replace(/</g, "&lt;") : '';

        list.innerHTML += `<div><strong>${safeUser}</strong>${safeText}</div>`;
    });
});
