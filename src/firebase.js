import {initializeApp} from 'firebase/app';
import {getAuth, signInAnonymously} from 'firebase/auth';
import {getFirestore, collection, doc, setDoc, updateDoc, deleteDoc, onSnapshot, query, where} from 'firebase/firestore';

const cfg = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID
};
const wrap = s => ({docs: s.docs.map(d => ({id: d.id, data: () => d.data()}))});

// Small adapter so the app code can use db.collection(n).doc(id).set() / .where().onSnapshot()
window.initFirebase = async () => {
  const app = initializeApp(cfg), auth = getAuth(app), fs = getFirestore(app);
  const user = auth.currentUser || (await signInAnonymously(auth)).user;
  const db = {
    collection: n => ({
      doc: id => ({
        set: d => setDoc(doc(fs, n, id), d),
        update: d => updateDoc(doc(fs, n, id), d),
        delete: () => deleteDoc(doc(fs, n, id))
      }),
      where: (f, op, v) => ({onSnapshot: (ok, err) => onSnapshot(query(collection(fs, n), where(f, op, v)), s => ok(wrap(s)), err)}),
      onSnapshot: (ok, err) => onSnapshot(collection(fs, n), s => ok(wrap(s)), err)
    })
  };
  return {db, uid: user.uid};
};
