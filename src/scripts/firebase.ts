import {
  getApp,
  getApps,
  initializeApp,
  type FirebaseApp,
  type FirebaseOptions,
} from "firebase/app";
import {
  getAnalytics,
  isSupported as isAnalyticsSupported,
  type Analytics,
} from "firebase/analytics";
import { getPerformance, type FirebasePerformance } from "firebase/performance";

export interface FirebaseServices {
  readonly app: FirebaseApp;
  readonly analytics: Analytics | null;
  readonly performance: FirebasePerformance | null;
}

const firebaseConfig: FirebaseOptions = {
  apiKey: "AIzaSyB2ulw-D5VlTLndHx7xWXzXaN9SQ9a-th8",
  authDomain: "pablotrindadedev.firebaseapp.com",
  projectId: "pablotrindadedev",
  storageBucket: "pablotrindadedev.firebasestorage.app",
  messagingSenderId: "420798505311",
  appId: "1:420798505311:web:24e5d8e32711273a4656ea",
  measurementId: "G-YCKJ7N2MG6",
};

let servicesPromise: Promise<FirebaseServices | null> | null = null;

async function createFirebaseServices(): Promise<FirebaseServices | null> {
  if (typeof window === "undefined") {
    return null;
  }

  const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);

  let analytics: Analytics | null = null;
  try {
    if (await isAnalyticsSupported()) {
      analytics = getAnalytics(app);
    }
  } catch {
    analytics = null;
  }

  let performance: FirebasePerformance | null = null;
  try {
    performance = getPerformance(app);
  } catch {
    performance = null;
  }

  return { app, analytics, performance };
}

export function initFirebase(): Promise<FirebaseServices | null> {
  if (!servicesPromise) {
    servicesPromise = createFirebaseServices();
  }
  return servicesPromise;
}
