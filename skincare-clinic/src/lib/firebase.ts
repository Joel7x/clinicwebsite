/**
 * Firebase initialisation — Realtime Database
 * Single import point for the whole app.
 */
import { initializeApp, getApps } from 'firebase/app'
import { getDatabase } from 'firebase/database'

const firebaseConfig = {
  apiKey:            'AIzaSyBBsca_IbK3aqrnNTo3WZhIxNJ6WB7PWHE',
  authDomain:        'skincare-clinic-897ee.firebaseapp.com',
  projectId:         'skincare-clinic-897ee',
  storageBucket:     'skincare-clinic-897ee.firebasestorage.app',
  messagingSenderId: '869190136319',
  appId:             '1:869190136319:web:c5b89be64e5ad7f36a37ca',
  measurementId:     'G-NZQR1YWDZX',
  // Realtime Database URL (us-central1 default)
  databaseURL:       'https://skincare-clinic-897ee-default-rtdb.firebaseio.com',
}

// Guard against HMR double-init
const app = getApps().length ? getApps()[0] : initializeApp(firebaseConfig)

export const db = getDatabase(app)
export default app
