/* OctoMaths : connexion Google et base de données Firebase.
   Ce module imite la petite API que le site utilise (db.doc, db.collection, user.id…),
   pour que le même index.html fonctionne sur le web (Firebase) et dans Claude. */
const V = '11.0.2';
const B = `https://www.gstatic.com/firebasejs/${V}/`;
const [{ initializeApp }, A, F] = await Promise.all([
  import(B + 'firebase-app.js'),
  import(B + 'firebase-auth.js'),
  import(B + 'firebase-firestore.js'),
]);

const conf = window.OCTO_FIREBASE;
const app = initializeApp(conf.firebase);
const auth = A.getAuth(app);
const fs = F.initializeFirestore(app, { localCache: F.persistentLocalCache() });

/* attendre de savoir si quelqu'un est déjà connecté */
const me = await new Promise(res => { const off = A.onAuthStateChanged(auth, u => { off(); res(u); }); });
/* au changement de compte, on recharge la page pour tout remettre à jour */
let first = true;
A.onAuthStateChanged(auth, u => { if (first) { first = false; return; } if ((u && u.uid) !== (me && me.uid)) location.reload(); });

const admins = (conf.admins || []).map(s => String(s).toLowerCase());
const isAdmin = !!(me && me.email && admins.includes(me.email.toLowerCase()));

/* profil public (nom et photo) : écrit à chaque connexion, lu pour afficher les auteurs */
if (me) {
  F.setDoc(F.doc(fs, 'profiles', me.uid), { name: me.displayName || '', photo: me.photoURL || '', at: Date.now() }, { merge: true }).catch(() => {});
}

const wrapSnap = s => ({ id: s.id, exists: s.exists(), data: () => s.data() });
const docApi = path => {
  const r = F.doc(fs, path);
  return {
    get: async () => wrapSnap(await F.getDoc(r)),
    set: d => F.setDoc(r, d),
    update: d => F.updateDoc(r, d),
    delete: () => F.deleteDoc(r),
  };
};
const query = (path, cons = []) => {
  const q = {
    orderBy: (f, dir = 'asc') => query(path, [...cons, F.orderBy(f, dir)]),
    limit: n => query(path, [...cons, F.limit(n)]),
    where: (f, op, v) => query(path, [...cons, F.where(f, op, v)]),
    get: async () => { const s = await F.getDocs(F.query(F.collection(fs, path), ...cons)); return { docs: s.docs.map(wrapSnap) }; },
    onSnapshot: (ok, err) => F.onSnapshot(F.query(F.collection(fs, path), ...cons), { includeMetadataChanges: true },
      s => ok({ docs: s.docs.map(wrapSnap), metadata: { fromCache: s.metadata.fromCache } }), err),
    add: d => F.addDoc(F.collection(fs, path), d),
    doc: id => docApi(path + '/' + id),
  };
  return q;
};

const db = { doc: docApi, collection: p => query(p) };

const names = {};
const user = {
  web: true,
  id: async () => (me ? me.uid : null),
  isOwner: async () => isAdmin,
  can: async () => !!me,
  email: () => (me ? me.email : ''),
  profiles: async ids => {
    const out = {};
    await Promise.all([...new Set(ids)].filter(Boolean).map(async id => {
      if (!(id in names)) {
        try { const s = await F.getDoc(F.doc(fs, 'profiles', id)); names[id] = s.exists() ? (s.data().name || '') : ''; }
        catch (e) { names[id] = ''; }
      }
      out[id] = { id, name: names[id] };
    }));
    return out;
  },
  signIn: async () => {
    const p = new A.GoogleAuthProvider();
    try { await A.signInWithPopup(auth, p); }
    catch (e) { if (e && /popup/.test(e.code || '')) await A.signInWithRedirect(auth, p); else throw e; }
  },
  signOut: () => A.signOut(auth),
};

export default { db, user };
