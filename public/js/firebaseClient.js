/**
 * KrishiMitra (ಕೃಷಿಮಿತ್ರ) - Firebase Accounts & Data Service
 * Project: krishimithra07
 * Signed-in farmers use Firebase Auth + Firestore (access enforced by firestore.rules).
 * Demo visitors keep their data in this browser only.
 */

const FIREBASE_CONFIG = {
  apiKey: "AIzaSyBwOF2qjRbXf9da9doFkJD-zENSOfVDL5o",
  authDomain: "krishimithra07.firebaseapp.com",
  projectId: "krishimithra07",
  storageBucket: "krishimithra07.firebasestorage.app",
  messagingSenderId: "467779727646",
  appId: "1:467779727646:web:e59519fbc4a16955c3190f",
  measurementId: "G-XPWN6DKDZ4"
};

/** Escapes text from URLs or the database before it goes into innerHTML. */
function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

const SESSION_KEY = 'km_current_farmer';

const DEMO_FARMER = {
  id: 'demo-farmer-mce-001',
  name: 'Ramesh Patil',
  email: 'demo@krishimitra.agr',
  district: 'Hassan',
  state: 'Karnataka',
  farmSize: 6.5,
  soilType: 'red_loamy',
  isDemo: true,
  memberSince: '2026'
};

const DEMO_PLOTS = [
  {
    id: 'demo-plot-001',
    farmerEmail: 'demo@krishimitra.agr',
    plotName: 'Plot A: Hassan Main Farm / ಹಾಸನ ಮುಖ್ಯ ಜಮೀನು',
    location: 'Hassan Rural, Karnataka',
    district: 'Hassan',
    areaAcres: 4.5,
    soilType: 'red_loamy',
    currentCrop: 'Finger Millet (Ragi • ರಾಗಿ)',
    waterSource: 'Borewell & Canal Channel',
    isPrimary: true
  },
  {
    id: 'demo-plot-002',
    farmerEmail: 'demo@krishimitra.agr',
    plotName: 'Plot B: Sakleshpur Estate / ಸಕಲೇಶಪುರ ತೋಟ',
    location: 'Sakleshpur, Hassan District',
    district: 'Hassan',
    areaAcres: 2.0,
    soilType: 'laterite',
    currentCrop: 'Coffee (Arabica • ಕಾಫಿ)',
    waterSource: 'Monsoon Rain & Sprinkler',
    isPrimary: false
  }
];

(function initKrishiFirebase() {
  const LOCAL_RECOMMENDATIONS_KEY = 'km_local_recommendations';
  const LOCAL_PLOTS_KEY = 'km_local_plots';
  const LOCAL_LIMIT = 50;

  let db = null;
  let auth = null;

  try {
    if (typeof firebase !== 'undefined' && firebase.initializeApp) {
      if (!firebase.apps.length) firebase.initializeApp(FIREBASE_CONFIG);
      db = firebase.firestore();
      auth = firebase.auth();
    }
  } catch (err) {
    console.warn('[KrishiDB] Firebase initialization error:', err);
  }

  // ---------------------------------------------------------------- session
  // localStorage only remembers what to display. Access to data is decided by
  // Firebase Auth and firestore.rules, never by this value.

  function getSessionFarmer() {
    try {
      const raw = localStorage.getItem(SESSION_KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) {
      // ignore storage errors
    }
    return DEMO_FARMER;
  }

  function setSessionFarmer(farmer) {
    const clean = {
      id: farmer.id,
      name: farmer.name || 'Farmer',
      email: (farmer.email || '').toLowerCase(),
      district: farmer.district || 'Hassan',
      state: farmer.state || 'Karnataka',
      farmSize: Number(farmer.farmSize) || 4.0,
      soilType: farmer.soilType || 'red_loamy',
      isDemo: Boolean(farmer.isDemo),
      memberSince: farmer.memberSince || new Date().getFullYear().toString()
    };
    try {
      localStorage.setItem(SESSION_KEY, JSON.stringify(clean));
    } catch (e) {
      // ignore storage errors
    }
    return clean;
  }

  async function clearSession() {
    try {
      localStorage.removeItem(SESSION_KEY);
    } catch (e) {
      // ignore storage errors
    }
    if (auth) await auth.signOut();
  }

  async function loadProfile(user) {
    let data = {};
    try {
      const snap = await db.collection('farmers').doc(user.uid).get();
      if (snap.exists) data = snap.data();
    } catch (err) {
      console.warn('[KrishiDB] Profile load failed:', err.message);
    }
    return setSessionFarmer({
      ...data,
      id: user.uid,
      email: user.email,
      name: data.name || user.displayName || user.email.split('@')[0],
      isDemo: false
    });
  }

  // Resolves once Firebase has restored (or ruled out) a signed-in user
  const authReady = new Promise(resolve => {
    if (!auth) return resolve();
    const unsubscribe = auth.onAuthStateChanged(async user => {
      unsubscribe();
      const session = getSessionFarmer();
      if (user && session.id !== user.uid) await loadProfile(user);
      if (!user && !session.isDemo) localStorage.removeItem(SESSION_KEY);
      resolve();
    }, () => resolve());
  });

  /** The signed-in Firebase user, or null for demo visitors (whose data stays on this device). */
  async function currentUser() {
    await authReady;
    return auth ? auth.currentUser : null;
  }

  // ---------------------------------------------------------------- accounts

  function friendlyAuthError(err) {
    const code = String(err.code || '');
    const text = `${code} ${err.message || ''}`.toLowerCase();
    if (text.includes('configuration-not-found') || text.includes('configuration_not_found') || text.includes('operation-not-allowed')) {
      return new Error('Farmer accounts are not switched on yet. Please use the demo farmer for now.');
    }
    const messages = {
      'auth/email-already-in-use': 'An account with this email already exists. Please sign in.',
      'auth/invalid-email': 'Please enter a valid email address.',
      'auth/weak-password': 'Password must be at least 6 characters.',
      'auth/invalid-credential': 'Incorrect email or password.',
      'auth/invalid-login-credentials': 'Incorrect email or password.',
      'auth/user-not-found': 'Incorrect email or password.',
      'auth/wrong-password': 'Incorrect email or password.',
      'auth/too-many-requests': 'Too many attempts. Please wait a few minutes and try again.',
      'auth/network-request-failed': 'No internet connection. Please try again.'
    };
    return new Error(messages[code] || 'Something went wrong. Please try again.');
  }

  function requireAuth() {
    if (!auth) throw new Error('Could not reach the sign-in service. Check your internet connection and reload.');
  }

  async function registerFarmer({ name, email, district, farmSize, soilType, password }) {
    requireAuth();
    const cleanName = String(name || '').trim();
    const cleanEmail = String(email || '').trim().toLowerCase();
    if (!cleanName || !cleanEmail || !password) throw new Error('Name, email, and password are required.');

    let user;
    try {
      ({ user } = await auth.createUserWithEmailAndPassword(cleanEmail, password));
    } catch (err) {
      throw friendlyAuthError(err);
    }

    const now = new Date().toISOString();
    const profile = {
      name: cleanName,
      email: cleanEmail,
      district: district || 'Hassan',
      state: 'Karnataka',
      farmSize: parseFloat(farmSize) || 4.0,
      soilType: soilType || 'red_loamy',
      memberSince: new Date().getFullYear().toString(),
      createdAt: now
    };
    const session = setSessionFarmer({ ...profile, id: user.uid });

    try {
      await user.updateProfile({ displayName: cleanName });
      await db.collection('farmers').doc(user.uid).set(profile);
      await db.collection('farms').add({
        farmerUid: user.uid,
        plotName: `${profile.district} Main Farm`,
        location: `${profile.district}, Karnataka`,
        district: profile.district,
        areaAcres: profile.farmSize,
        soilType: profile.soilType,
        currentCrop: 'Pending Evaluation',
        waterSource: 'Rainfed / Borewell',
        isPrimary: true,
        createdAt: now
      });
    } catch (err) {
      // The account itself exists, so let the farmer continue
      console.warn('[KrishiDB] Account created, but farm details were not saved:', err.message);
    }
    return session;
  }

  async function loginFarmer({ email, password }) {
    const cleanEmail = String(email || '').trim().toLowerCase();
    if (cleanEmail === DEMO_FARMER.email) return loginDemoFarmer();
    requireAuth();
    try {
      const { user } = await auth.signInWithEmailAndPassword(cleanEmail, password);
      return await loadProfile(user);
    } catch (err) {
      throw friendlyAuthError(err);
    }
  }

  async function resetPassword(email) {
    requireAuth();
    try {
      await auth.sendPasswordResetEmail(String(email || '').trim().toLowerCase());
    } catch (err) {
      throw friendlyAuthError(err);
    }
  }

  async function loginDemoFarmer() {
    await clearSession();
    return setSessionFarmer(DEMO_FARMER);
  }

  async function fetchFarmerProfile() {
    const user = await currentUser();
    return user ? loadProfile(user) : getSessionFarmer();
  }

  // ---------------------------------------------------------------- farm data

  function readLocal(key) {
    try {
      const items = JSON.parse(localStorage.getItem(key));
      return Array.isArray(items) ? items : [];
    } catch (e) {
      return [];
    }
  }

  function addLocal(key, item) {
    const saved = { ...item, id: `local-${Date.now()}-${Math.random().toString(36).slice(2, 8)}` };
    localStorage.setItem(key, JSON.stringify([saved, ...readLocal(key)].slice(0, LOCAL_LIMIT)));
    return saved;
  }

  async function add(collection, localKey, data) {
    const user = await currentUser();
    if (!user) return addLocal(localKey, data);
    const payload = { ...data, farmerUid: user.uid };
    const ref = await db.collection(collection).add(payload);
    return { ...payload, id: ref.id };
  }

  async function list(collection, user) {
    const snap = await db.collection(collection).where('farmerUid', '==', user.uid).get();
    return snap.docs.map(doc => ({ ...doc.data(), id: doc.id }));
  }

  async function getFarmPlots() {
    const user = await currentUser();
    if (!user) return [...DEMO_PLOTS, ...readLocal(LOCAL_PLOTS_KEY)];
    try {
      return await list('farms', user);
    } catch (err) {
      console.warn('[KrishiDB] getFarmPlots failed:', err.message);
      return [];
    }
  }

  async function addFarmPlot(plotInput) {
    return add('farms', LOCAL_PLOTS_KEY, {
      plotName: plotInput.plotName.trim(),
      location: `${plotInput.district}, Karnataka`,
      district: plotInput.district,
      areaAcres: parseFloat(plotInput.areaAcres) || 2.0,
      soilType: plotInput.soilType || 'red_loamy',
      currentCrop: plotInput.currentCrop || 'New Plot',
      waterSource: plotInput.waterSource || 'Borewell / Rainfed',
      isPrimary: false,
      createdAt: new Date().toISOString()
    });
  }

  async function saveRecommendation(recData) {
    const now = new Date();
    await authReady;
    return add('recommendations', LOCAL_RECOMMENDATIONS_KEY, {
      farmerName: getSessionFarmer().name,
      crop: recData.crop,
      kannadaName: recData.kannadaName || '',
      score: recData.score || 0,
      isMLModel: Boolean(recData.isMLModel),
      location: recData.location || 'Hassan, Karnataka',
      district: recData.district || 'Hassan',
      taluk: recData.taluk || recData.district || 'Hassan',
      soilType: recData.soilType || 'red_loamy',
      season: recData.season || 'kharif',
      nitrogen: recData.nitrogen ?? null,
      phosphorus: recData.phosphorus ?? null,
      potassium: recData.potassium ?? null,
      ph: recData.ph ?? null,
      weatherSummary: recData.weatherSummary || '',
      temperature: recData.temperature ?? null,
      humidity: recData.humidity ?? null,
      rainChance: recData.rainChance ?? null,
      sprayStatus: recData.sprayStatus || '',
      irrigationBadge: recData.irrigationBadge || 'Check Irrigation Plan',
      irrigationHeadline: recData.irrigationHeadline || '',
      irrigationStatus: recData.irrigationStatus || 'irrigate',
      waterNeedMm: recData.waterNeedMm ?? 0,
      queryUrl: recData.queryUrl || '',
      createdAt: now.toISOString(),
      createdAtMs: now.getTime()
    });
  }

  async function getRecommendations(limitCount = 25) {
    const user = await currentUser();
    let items = [];
    try {
      items = user ? await list('recommendations', user) : readLocal(LOCAL_RECOMMENDATIONS_KEY);
    } catch (err) {
      console.warn('[KrishiDB] getRecommendations failed:', err.message);
    }
    items.sort((a, b) => (b.createdAtMs || 0) - (a.createdAtMs || 0));
    return items.slice(0, limitCount);
  }

  async function deleteRecommendation(docId) {
    if (!docId) return false;
    const user = await currentUser();
    if (user) {
      await db.collection('recommendations').doc(docId).delete();
    } else {
      localStorage.setItem(LOCAL_RECOMMENDATIONS_KEY,
        JSON.stringify(readLocal(LOCAL_RECOMMENDATIONS_KEY).filter(item => item.id !== docId)));
    }
    return true;
  }

  /** Where this visitor's records are kept, for display. */
  function storageLabel() {
    return getSessionFarmer().isDemo ? 'Saved on this device' : 'Saved to your account';
  }

  function updateNavbarUser() {
    const farmer = getSessionFarmer();
    const navCta = document.querySelector('.nav-cta');
    if (!navCta) return;

    const profileLink = navCta.querySelector('a[href="profile.html"]');
    if (profileLink) {
      const label = farmer.isDemo ? `${farmer.name} (Demo)` : farmer.name;
      (profileLink.querySelector('span') || profileLink).textContent = label;
    }
  }

  window.KrishiDB = {
    getSessionFarmer,
    clearSession,
    registerFarmer,
    loginFarmer,
    loginDemoFarmer,
    resetPassword,
    fetchFarmerProfile,
    getFarmPlots,
    addFarmPlot,
    saveRecommendation,
    getRecommendations,
    deleteRecommendation,
    storageLabel,
    updateNavbarUser
  };

  document.addEventListener('DOMContentLoaded', () => {
    updateNavbarUser();
    authReady.then(updateNavbarUser);
  });
})();
