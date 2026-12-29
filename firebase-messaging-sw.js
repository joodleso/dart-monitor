importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: "AIzaSyAdUtNq1CBvcuCE9Jfd0R0PH13rfu7Rzow",
  authDomain: "dart-radar-7d200.firebaseapp.com",
  projectId: "dart-radar-7d200",
  storageBucket: "dart-radar-7d200.firebasestorage.app",
  messagingSenderId: "145757911087",
  appId: "1:145757911087:web:b1b2d5bf937b7c1596eeda",
  measurementId: "G-BV7KFVX5LZ"
});

const messaging = firebase.messaging();

// 백그라운드 상태에서 푸시 알림이 도착했을 때 화면에 띄워주는 코드
messaging.onBackgroundMessage((payload) => {
  const title = payload.notification?.title || '📢 새 공시 알림';
  const options = {
    body: payload.notification?.body || '',
    icon: 'https://cdn-icons-png.flaticon.com/512/2910/2910311.png',
    data: { url: payload.data?.link || './' }
  };
  self.registration.showNotification(notificationTitle, {
  body: notificationBody,
  icon: './icon.png',
  badge: './icon.png',
  data: { url: targetUrl }
  });
});

// 푸시 알림을 클릭했을 때 DART 원문(또는 웹앱) 열기
self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const targetUrl = event.notification.data?.url || './';
  event.waitUntil(clients.openWindow(targetUrl));
});
