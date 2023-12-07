importScripts("https://www.gstatic.com/firebasejs/9.22.1/firebase-app-compat.js")

importScripts("https://www.gstatic.com/firebasejs/9.22.1/firebase-messaging-compat.js")


const firebaseConfig = {
    apiKey: "AIzaSyA0NMS4M3CHBwsxhDZWfz3ZI9BTjV0rAZo",
    authDomain: "upds-app-5acec.firebaseapp.com",
    projectId: "upds-app-5acec",
    storageBucket: "upds-app-5acec.appspot.com",
    messagingSenderId: "872888782411",
    appId: "1:872888782411:web:5e230105037a3edc4307ce",
    measurementId: "G-Z16ZF3QWSS"
};

const FirebaseApp = firebase.initializeApp(firebaseConfig);
const FirebaseMessaging = firebase.messaging(FirebaseApp)


FirebaseMessaging.onBackgroundMessage(payload => {
    console.log('message received: ');
    const title = payload.notification.title
    const options = {
        body: payload.notification.body,
        icon: "./logo.ico"
    }

    return self.registration.showNotification(
        title, options
    )
})