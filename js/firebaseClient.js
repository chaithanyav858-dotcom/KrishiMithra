/**
 * KrishiMitra (ಕೃಷಿಮಿತ್ರ) - Firebase Firestore Client Service
 * Project: krishimithra07
 * Connects static web pages directly to Google Cloud Firestore without a bundler.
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
  let db = null;
  let ready = false;

  try {
    if (typeof firebase !== 'undefined' && firebase.initializeApp) {
      if (!firebase.apps.length) {
        firebase.initializeApp(FIREBASE_CONFIG);
      }
      db = firebase.firestore();
      ready = true;
    }
  } catch (err) {
    console.warn('[KrishiDB] Firebase initialization error:', err);
  }

  async function hashPassword(password) {
    try {
      const msgBuffer = new TextEncoder().encode(String(password));
      const hashBuffer = await crypto.subtle.digest('SHA-256', msgBuffer);
      const hashArray = Array.from(new Uint8Array(hashBuffer));
      return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
    } catch (e) {
      // Fallback for non-secure contexts
      return btoa(unescape(encodeURIComponent(String(password))));
    }
  }

  function getSessionFarmer() {
    try {
      const raw = localStorage.getItem(SESSION_KEY);
      if (raw) {
        return JSON.parse(raw);
      }
    } catch (e) {
      // ignore storage errors
    }
    return DEMO_FARMER;
  }

  function setSessionFarmer(farmer) {
    try {
      const clean = {
        id: farmer.id || farmer.email,
        name: farmer.name || 'Farmer',
        email: (farmer.email || '').toLowerCase(),
        district: farmer.district || 'Hassan',
        state: farmer.state || 'Karnataka',
        farmSize: Number(farmer.farmSize) || 4.0,
        soilType: farmer.soilType || 'red_loamy',
        isDemo: Boolean(farmer.isDemo),
        memberSince: farmer.memberSince || new Date().getFullYear().toString()
      };
      localStorage.setItem(SESSION_KEY, JSON.stringify(clean));
      return clean;
    } catch (e) {
      return farmer;
    }
  }

  function clearSession() {
    try {
      localStorage.removeItem(SESSION_KEY);
    } catch (e) {
      // ignore
    }
  }

  async function ensureDemoSeeded() {
    if (!ready || !db) return;
    try {
      const demoRef = db.collection('farmers').doc(DEMO_FARMER.email);
      const snap = await demoRef.get();
      if (!snap.exists) {
        const pwHash = await hashPassword('Demo@123');
        await demoRef.set({
          ...DEMO_FARMER,
          passwordHash: pwHash,
          createdAt: new Date().toISOString(),
          createdAtMs: Date.now()
        });
        for (const plot of DEMO_PLOTS) {
          await db.collection('farms').doc(plot.id).set({
            ...plot,
            createdAt: new Date().toISOString()
          });
        }
      }
    } catch (err) {
      console.warn('[KrishiDB] Demo seed check skipped:', err.message);
    }
  }

  async function registerFarmer({ name, email, district, farmSize, soilType, password }) {
    if (!ready || !db) {
      throw new Error('Firebase Firestore is not connected right now.');
    }
    const cleanEmail = String(email || '').trim().toLowerCase();
    if (!cleanEmail || !password || !name) {
      throw new Error('Name, email, and password are required.');
    }

    const farmerRef = db.collection('farmers').doc(cleanEmail);
    const existing = await farmerRef.get();
    if (existing.exists) {
      throw new Error('An account with this email already exists. Please sign in.');
    }

    const passwordHash = await hashPassword(password);
    const now = new Date().toISOString();
    const farmerDoc = {
      id: cleanEmail,
      name: name.trim(),
      email: cleanEmail,
      district: district || 'Hassan',
      state: 'Karnataka',
      farmSize: parseFloat(farmSize) || 4.0,
      soilType: soilType || 'red_loamy',
      passwordHash,
      isDemo: false,
      memberSince: new Date().getFullYear().toString(),
      createdAt: now,
      createdAtMs: Date.now()
    };

    await farmerRef.set(farmerDoc);

    // Create default primary farm plot in Firestore
    await db.collection('farms').add({
      farmerEmail: cleanEmail,
      plotName: `${district || 'Hassan'} Main Farm`,
      location: `${district || 'Hassan'}, Karnataka`,
      district: district || 'Hassan',
      areaAcres: parseFloat(farmSize) || 4.0,
      soilType: soilType || 'red_loamy',
      currentCrop: 'Pending Evaluation',
      waterSource: 'Rainfed / Borewell',
      isPrimary: true,
      createdAt: now
    });

    return setSessionFarmer(farmerDoc);
  }

  async function loginFarmer({ email, password }) {
    const cleanEmail = String(email || '').trim().toLowerCase();
    if (cleanEmail === DEMO_FARMER.email && password === 'Demo@123') {
      await ensureDemoSeeded();
      return setSessionFarmer(DEMO_FARMER);
    }

    if (!ready || !db) {
      throw new Error('Firebase Firestore is not connected.');
    }

    const snap = await db.collection('farmers').doc(cleanEmail).get();
    if (!snap.exists) {
      throw new Error('No farmer account found with this email. Please register first.');
    }

    const data = snap.data();
    const enteredHash = await hashPassword(password);
    if (data.passwordHash && data.passwordHash !== enteredHash) {
      throw new Error('Incorrect password. Please try again.');
    }

    return setSessionFarmer(data);
  }

  async function loginDemoFarmer() {
    await ensureDemoSeeded();
    return setSessionFarmer(DEMO_FARMER);
  }

  async function fetchFarmerProfile(email) {
    const session = getSessionFarmer();
    const targetEmail = (email || session.email || DEMO_FARMER.email).toLowerCase();
    if (!ready || !db) return session;
    try {
      const snap = await db.collection('farmers').doc(targetEmail).get();
      if (snap.exists) {
        const merged = { ...session, ...snap.data() };
        setSessionFarmer(merged);
        return merged;
      }
    } catch (e) {
      console.warn('[KrishiDB] fetchFarmerProfile failed:', e.message);
    }
    return session;
  }

  async function getFarmPlots(email) {
    const session = getSessionFarmer();
    const targetEmail = (email || session.email || DEMO_FARMER.email).toLowerCase();
    if (!ready || !db) {
      return targetEmail === DEMO_FARMER.email ? DEMO_PLOTS : [];
    }
    try {
      if (targetEmail === DEMO_FARMER.email) {
        await ensureDemoSeeded();
      }
      const snap = await db.collection('farms')
        .where('farmerEmail', '==', targetEmail)
        .get();
      if (!snap.empty) {
        return snap.docs.map(d => ({ id: d.id, ...d.data() }));
      }
      return targetEmail === DEMO_FARMER.email ? DEMO_PLOTS : [];
    } catch (err) {
      console.warn('[KrishiDB] getFarmPlots failed:', err.message);
      return targetEmail === DEMO_FARMER.email ? DEMO_PLOTS : [];
    }
  }

  async function addFarmPlot(plotInput) {
    if (!ready || !db) {
      throw new Error('Firebase Firestore is not connected.');
    }
    const session = getSessionFarmer();
    const docData = {
      farmerEmail: session.email,
      plotName: plotInput.plotName.trim(),
      location: `${plotInput.district}, Karnataka`,
      district: plotInput.district,
      areaAcres: parseFloat(plotInput.areaAcres) || 2.0,
      soilType: plotInput.soilType || 'red_loamy',
      currentCrop: plotInput.currentCrop || 'New Plot',
      waterSource: plotInput.waterSource || 'Borewell / Rainfed',
      isPrimary: false,
      createdAt: new Date().toISOString()
    };
    const ref = await db.collection('farms').add(docData);
    return { id: ref.id, ...docData };
  }

  async function saveRecommendation(recData) {
    if (!ready || !db) {
      throw new Error('Firebase Firestore is not connected.');
    }
    const session = getSessionFarmer();
    const now = new Date();
    const payload = {
      farmerEmail: session.email,
      farmerName: session.name,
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
    };

    const ref = await db.collection('recommendations').add(payload);
    return { id: ref.id, ...payload };
  }

  async function getRecommendations(limitCount = 25) {
    if (!ready || !db) return [];
    const session = getSessionFarmer();
    try {
      // Query without composite index requirements, sort in memory cleanly
      const snap = await db.collection('recommendations')
        .where('farmerEmail', '==', session.email)
        .get();

      const items = snap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      items.sort((a, b) => (b.createdAtMs || 0) - (a.createdAtMs || 0));
      return items.slice(0, limitCount);
    } catch (err) {
      console.warn('[KrishiDB] getRecommendations failed:', err.message);
      return [];
    }
  }

  async function deleteRecommendation(docId) {
    if (!ready || !db || !docId) return false;
    await db.collection('recommendations').doc(docId).delete();
    return true;
  }

  function updateNavbarUser() {
    const farmer = getSessionFarmer();
    const navCta = document.querySelector('.nav-cta');
    if (!navCta) return;

    const profileLink = navCta.querySelector('a[href="profile.html"]');
    if (profileLink) {
      const span = profileLink.querySelector('span');
      if (span) {
        span.textContent = farmer.name;
      } else {
        profileLink.textContent = farmer.name;
      }
    }
  }

  window.KrishiDB = {
    isConnected: () => ready,
    projectId: FIREBASE_CONFIG.projectId,
    getSessionFarmer,
    setSessionFarmer,
    clearSession,
    registerFarmer,
    loginFarmer,
    loginDemoFarmer,
    fetchFarmerProfile,
    getFarmPlots,
    addFarmPlot,
    saveRecommendation,
    getRecommendations,
    deleteRecommendation,
    updateNavbarUser
  };

  if (typeof document !== 'undefined') {
    document.addEventListener('DOMContentLoaded', () => {
      updateNavbarUser();
    });
  }
})();
