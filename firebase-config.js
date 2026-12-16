import { initializeApp } from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js';
import { getAuth } from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js';
import { getFirestore } from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js';
const app = initializeApp({apiKey:'AIzaSyDzDjk-J7YHTpB7y2LJePczJRjHZhLyoVo',authDomain:'qptlabist.firebaseapp.com',projectId:'qptlabist',storageBucket:'qptlabist.firebasestorage.app',messagingSenderId:'820898251615',appId:'1:820898251615:web:b4547c2983bc3d69246cea'});
export const auth=getAuth(app), db=getFirestore(app);
