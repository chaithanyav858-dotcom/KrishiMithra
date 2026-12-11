/**
 * KrishiMitra (ಕೃಷಿಮಿತ್ರ) - Client-side Agricultural Intelligence Engine
 * Pure Vanilla JavaScript: Runs directly in any browser and on GitHub Pages!
 * Provides dynamic crop evaluation, live Open-Meteo weather feeds, and smart irrigation calculations.
 */


const KARNATAKA_DISTRICTS_TALUKS = {
  'Hassan': {
    kannada: 'ಹಾಸನ',
    zone: 'Southern Transition Zone',
    taluks: [
      { en: 'Hassan', kn: 'ಹಾಸನ', lat: 13.0033, lon: 76.1004 },
      { en: 'Channarayapatna', kn: 'ಚನ್ನರಾಯಪಟ್ಟಣ', lat: 12.9056, lon: 76.3912 },
      { en: 'Arsikere', kn: 'ಅರಸೀಕೆರೆ', lat: 13.3150, lon: 76.2575 },
      { en: 'Belur', kn: 'ಬೇಲೂರು', lat: 13.1625, lon: 75.8647 },
      { en: 'Sakleshpur', kn: 'ಸಕಲೇಶಪುರ', lat: 12.9438, lon: 75.7878 },
      { en: 'Holenarasipur', kn: 'ಹೊಳೆನರಸೀಪುರ', lat: 12.7886, lon: 76.2447 },
      { en: 'Arkalgud', kn: 'ಅರಕಲಗೂಡು', lat: 12.7667, lon: 76.0583 },
      { en: 'Alur', kn: 'ಆಲೂರು', lat: 12.9833, lon: 75.9833 }
    ]
  },
  'Dharwad': {
    kannada: 'ಧಾರವಾಡ',
    zone: 'Northern Transition / Black Soil',
    taluks: [
      { en: 'Dharwad', kn: 'ಧಾರವಾಡ', lat: 15.4589, lon: 75.0078 },
      { en: 'Hubballi', kn: 'ಹುಬ್ಬಳ್ಳಿ', lat: 15.3647, lon: 75.1240 },
      { en: 'Kalghatgi', kn: 'ಕಲಘಟಗಿ', lat: 15.1833, lon: 74.9667 },
      { en: 'Navalgund', kn: 'ನವಲಗುಂದ', lat: 15.5667, lon: 75.3667 },
      { en: 'Kundgol', kn: 'ಕುಂದಗೋಳ', lat: 15.2500, lon: 75.2500 },
      { en: 'Alnavar', kn: 'ಅಳ್ನಾವರ', lat: 15.4333, lon: 74.7333 },
      { en: 'Annigeri', kn: 'ಅಣ್ಣಿಗೇರಿ', lat: 15.4167, lon: 75.4333 }
    ]
  },
  'Belagavi': {
    kannada: 'ಬೆಳಗಾವಿ',
    zone: 'Northern Transition Zone',
    taluks: [
      { en: 'Belagavi', kn: 'ಬೆಳಗಾವಿ', lat: 15.8497, lon: 74.4977 },
      { en: 'Chikkodi', kn: 'ಚಿಕ್ಕೋಡಿ', lat: 16.4333, lon: 74.6000 },
      { en: 'Athani', kn: 'ಅಥಣಿ', lat: 16.7333, lon: 75.0667 },
      { en: 'Gokak', kn: 'ಗೋಕಾಕ', lat: 16.1667, lon: 74.8333 },
      { en: 'Bailhongal', kn: 'ಬೈಲಹೊಂಗಲ', lat: 15.8167, lon: 74.8667 },
      { en: 'Hukkeri', kn: 'ಹುಕ್ಕೇರಿ', lat: 16.2333, lon: 74.6000 },
      { en: 'Ramdurg', kn: 'ರಾಮದುರ್ಗ', lat: 15.9500, lon: 75.3000 },
      { en: 'Saundatti', kn: 'ಸವದತ್ತಿ', lat: 15.7667, lon: 75.1167 },
      { en: 'Raybag', kn: 'ರಾಯಭಾಗ', lat: 16.4833, lon: 74.7833 },
      { en: 'Khanapur', kn: 'ಖಾನಾಪುರ', lat: 15.6333, lon: 74.5167 },
      { en: 'Kittur', kn: 'ಕಿತ್ತೂರು', lat: 15.6000, lon: 74.7833 },
      { en: 'Nipani', kn: 'ನಿಪ್ಪಾಣಿ', lat: 16.4000, lon: 74.3833 }
    ]
  },
  'Mandya': {
    kannada: 'ಮಂಡ್ಯ',
    zone: 'Southern Dry / Cauvery Basin',
    taluks: [
      { en: 'Mandya', kn: 'ಮಂಡ್ಯ', lat: 12.5226, lon: 76.8973 },
      { en: 'Maddur', kn: 'ಮದ್ದೂರು', lat: 12.5833, lon: 77.0500 },
      { en: 'Malavalli', kn: 'ಮಳವಳ್ಳಿ', lat: 12.3833, lon: 77.0667 },
      { en: 'Pandavapura', kn: 'ಪಾಂಡವಪುರ', lat: 12.5000, lon: 76.6667 },
      { en: 'Srirangapatna', kn: 'ಶ್ರೀರಂಗಪಟ್ಟಣ', lat: 12.4183, lon: 76.6947 },
      { en: 'Krishnarajpet (K.R. Pet)', kn: 'ಕೃಷ್ಣರಾಜಪೇಟೆ', lat: 12.6667, lon: 76.4833 },
      { en: 'Nagamangala', kn: 'ನಾಗಮಂಗಲ', lat: 12.8167, lon: 76.7500 }
    ]
  },
  'Mysuru': {
    kannada: 'ಮೈಸೂರು',
    zone: 'Southern Dry Zone',
    taluks: [
      { en: 'Mysuru', kn: 'ಮೈಸೂರು', lat: 12.2958, lon: 76.6394 },
      { en: 'Nanjangud', kn: 'ನಂಜನಗೂಡು', lat: 12.1167, lon: 76.6833 },
      { en: 'Hunsur', kn: 'ಹುಣಸೂರು', lat: 12.3167, lon: 76.2833 },
      { en: 'Piriyapatna', kn: 'ಪಿರಿಯಾಪಟ್ಟಣ', lat: 12.3333, lon: 76.1000 },
      { en: 'T. Narasipura', kn: 'ಟಿ. ನರಸೀಪುರ', lat: 12.2167, lon: 76.9000 },
      { en: 'K.R. Nagar', kn: 'ಕೆ.ಆರ್. ನಗರ', lat: 12.5833, lon: 76.3833 },
      { en: 'H.D. Kote', kn: 'ಎಚ್.ಡಿ. ಕೋಟೆ', lat: 11.9833, lon: 76.3333 },
      { en: 'Saragur', kn: 'ಸರಗೂರು', lat: 11.9667, lon: 76.4167 }
    ]
  },
  'Shivamogga': {
    kannada: 'ಶಿವಮೊಗ್ಗ',
    zone: 'Malnad / Central Zone',
    taluks: [
      { en: 'Shivamogga', kn: 'ಶಿವಮೊಗ್ಗ', lat: 13.9299, lon: 75.5681 },
      { en: 'Bhadravathi', kn: 'ಭದ್ರಾವತಿ', lat: 13.8400, lon: 75.7000 },
      { en: 'Sagar', kn: 'ಸಾಗರ', lat: 14.1667, lon: 75.0333 },
      { en: 'Shikaripura', kn: 'ಶಿಕಾರಿಪುರ', lat: 14.2667, lon: 75.3500 },
      { en: 'Soraba', kn: 'ಸೊರಬ', lat: 14.3833, lon: 75.1000 },
      { en: 'Thirthahalli', kn: 'ತೀರ್ಥಹಳ್ಳಿ', lat: 13.6833, lon: 75.2333 },
      { en: 'Hosanagara', kn: 'ಹೊಸನಗರ', lat: 13.9167, lon: 75.0667 }
    ]
  },
  'Chikkamagaluru': {
    kannada: 'ಚಿಕ್ಕಮಗಳೂರು',
    zone: 'Hill / Coffee Tract',
    taluks: [
      { en: 'Chikkamagaluru', kn: 'ಚಿಕ್ಕಮಗಳೂರು', lat: 13.3161, lon: 75.7720 },
      { en: 'Mudigere', kn: 'ಮೂಡಿಗೆರೆ', lat: 13.1333, lon: 75.6333 },
      { en: 'Kadur', kn: 'ಕಡೂರು', lat: 13.5500, lon: 76.0167 },
      { en: 'Tarikere', kn: 'ತರೀಕೆರೆ', lat: 13.7167, lon: 75.8167 },
      { en: 'Koppa', kn: 'ಕೊಪ್ಪ', lat: 13.5333, lon: 75.3667 },
      { en: 'Sringeri', kn: 'ಶೃಂಗೇರಿ', lat: 13.4167, lon: 75.2500 },
      { en: 'Narasimharajapura (NR Pura)', kn: 'ಎನ್.ಆರ್. ಪುರ', lat: 13.6167, lon: 75.5167 },
      { en: 'Ajjampura', kn: 'ಅಜ್ಜಂಪುರ', lat: 13.7167, lon: 76.0167 }
    ]
  },
  'Tumakuru': {
    kannada: 'ತುಮಕೂರು',
    zone: 'Eastern Dry Zone',
    taluks: [
      { en: 'Tumakuru', kn: 'ತುಮಕೂರು', lat: 13.3409, lon: 77.1006 },
      { en: 'Tiptur', kn: 'ತಿಪಟೂರು', lat: 13.2667, lon: 76.4833 },
      { en: 'Gubbi', kn: 'ಗುಬ್ಬಿ', lat: 13.3167, lon: 76.9333 },
      { en: 'Kunigal', kn: 'ಕುಣಿಗಲ್', lat: 13.0167, lon: 77.0333 },
      { en: 'Madhugiri', kn: 'ಮಧುಗಿರಿ', lat: 13.6667, lon: 77.2167 },
      { en: 'Sira', kn: 'ಶಿರಾ', lat: 13.7500, lon: 76.9000 },
      { en: 'Koratagere', kn: 'ಕೊರಟಗೆರೆ', lat: 13.5167, lon: 77.2333 },
      { en: 'Pavagada', kn: 'ಪಾವಗಡ', lat: 14.1000, lon: 77.2833 },
      { en: 'Turuvekere', kn: 'ತುರುವೇಕೆರೆ', lat: 13.1667, lon: 76.6667 },
      { en: 'Chikkanayakanahalli', kn: 'ಚಿಕ್ಕನಾಯಕನಹಳ್ಳಿ', lat: 13.4167, lon: 76.6167 }
    ]
  },
  'Davangere': {
    kannada: 'ದಾವಣಗೆರೆ',
    zone: 'Central Dry Zone',
    taluks: [
      { en: 'Davangere', kn: 'ದಾವಣಗೆರೆ', lat: 14.4644, lon: 75.9218 },
      { en: 'Harihara', kn: 'ಹರಿಹರ', lat: 14.5167, lon: 75.8000 },
      { en: 'Channagiri', kn: 'ಚನ್ನಗಿರಿ', lat: 14.0333, lon: 75.9333 },
      { en: 'Honnali', kn: 'ಹೊನ್ನಾಳಿ', lat: 14.2500, lon: 75.6500 },
      { en: 'Nyamathi', kn: 'ನ್ಯಾಮತಿ', lat: 14.1500, lon: 75.5667 },
      { en: 'Jagalur', kn: 'ಜಗಳೂರು', lat: 14.5333, lon: 76.3500 }
    ]
  },
  'Ballari': {
    kannada: 'ಬಳ್ಳಾರಿ',
    zone: 'Northeastern Dry Zone',
    taluks: [
      { en: 'Ballari', kn: 'ಬಳ್ಳಾರಿ', lat: 15.1394, lon: 76.9214 },
      { en: 'Sandur', kn: 'ಸಂಡೂರು', lat: 15.0833, lon: 76.5500 },
      { en: 'Siruguppa', kn: 'ಸಿರುಗುಪ್ಪ', lat: 15.6333, lon: 76.9000 },
      { en: 'Kampli', kn: 'ಕಂಪ್ಲಿ', lat: 15.4000, lon: 76.6167 },
      { en: 'Kurugodu', kn: 'ಕುರುಗೋಡು', lat: 15.3500, lon: 76.8333 }
    ]
  },
  'Kalaburagi': {
    kannada: 'ಕಲಬುರಗಿ',
    zone: 'Northeastern Transition Zone',
    taluks: [
      { en: 'Kalaburagi', kn: 'ಕಲಬುರಗಿ', lat: 17.3297, lon: 76.8343 },
      { en: 'Aland', kn: 'ಆಳಂದ', lat: 17.5667, lon: 76.5667 },
      { en: 'Afzalpur', kn: 'ಅಫಜಲಪುರ', lat: 17.2000, lon: 76.3500 },
      { en: 'Chincholi', kn: 'ಚಿಂಚೋಳಿ', lat: 17.4667, lon: 77.4333 },
      { en: 'Chitapur', kn: 'ಚಿತ್ತಾಪುರ', lat: 17.1167, lon: 77.0833 },
      { en: 'Jewargi', kn: 'ಜೇವರ್ಗಿ', lat: 17.0167, lon: 76.7667 },
      { en: 'Sedam', kn: 'ಸೇಡಂ', lat: 17.1833, lon: 77.2833 }
    ]
  },
  'Vijayapura': {
    kannada: 'ವಿಜಯಪುರ',
    zone: 'Northern Dry Zone',
    taluks: [
      { en: 'Vijayapura', kn: 'ವಿಜಯಪುರ', lat: 16.8302, lon: 75.7100 },
      { en: 'Indi', kn: 'ಇಂಡಿ', lat: 17.1833, lon: 75.9667 },
      { en: 'Basavana Bagewadi', kn: 'ಬಸವನ ಬಾಗೇವಾಡಿ', lat: 16.5833, lon: 75.9667 },
      { en: 'Muddebihal', kn: 'ಮುದ್ದೇಬಿಹಾಳ', lat: 16.3333, lon: 76.1333 },
      { en: 'Sindagi', kn: 'ಸಿಂದಗಿ', lat: 16.9167, lon: 76.2333 },
      { en: 'Talikoti', kn: 'ತಾಳಿಕೋಟೆ', lat: 16.4833, lon: 76.3167 }
    ]
  },
  'Bagalkot': {
    kannada: 'ಬಾಗಲಕೋಟೆ',
    zone: 'Northern Dry Zone',
    taluks: [
      { en: 'Bagalkot', kn: 'ಬಾಗಲಕೋಟೆ', lat: 16.1817, lon: 75.6958 },
      { en: 'Badami', kn: 'ಬಾದಾಮಿ', lat: 15.9167, lon: 75.6833 },
      { en: 'Jamkhandi', kn: 'ಜಮಖಂಡಿ', lat: 16.5167, lon: 75.3000 },
      { en: 'Mudhol', kn: 'ಮುಧೋಳ', lat: 16.3500, lon: 75.2833 },
      { en: 'Hungund', kn: 'ಹುನಗುಂದ', lat: 16.0667, lon: 76.0500 },
      { en: 'Ilkal', kn: 'ಇಳಕಲ್', lat: 15.9667, lon: 76.1167 }
    ]
  },
  'Chitradurga': {
    kannada: 'ಚಿತ್ರದುರ್ಗ',
    zone: 'Central Dry Zone',
    taluks: [
      { en: 'Chitradurga', kn: 'ಚಿತ್ರದುರ್ಗ', lat: 14.2251, lon: 76.3980 },
      { en: 'Challakere', kn: 'ಚಳ್ಳಕೆರೆ', lat: 14.3167, lon: 76.6500 },
      { en: 'Hiriyur', kn: 'ಹಿರಿಯೂರು', lat: 13.9500, lon: 76.6167 },
      { en: 'Holalkere', kn: 'ಹೊಳಲ್ಕೆರೆ', lat: 14.0333, lon: 76.1833 },
      { en: 'Hosadurga', kn: 'ಹೊಸದುರ್ಗ', lat: 13.8000, lon: 76.2833 }
    ]
  },
  'Kodagu': {
    kannada: 'ಕೊಡಗು',
    zone: 'Western Ghats / Plantation',
    taluks: [
      { en: 'Madikeri', kn: 'ಮಡಿಕೇರಿ', lat: 12.4244, lon: 75.7382 },
      { en: 'Somwarpet', kn: 'ಸೋಮವಾರಪೇಟೆ', lat: 12.6000, lon: 75.8667 },
      { en: 'Virajpet', kn: 'ವಿರಾಜಪೇಟೆ', lat: 12.2000, lon: 75.8000 },
      { en: 'Kushalnagar', kn: 'ಕುಶಾಲನಗರ', lat: 12.4667, lon: 75.9667 }
    ]
  },
  'Udupi': {
    kannada: 'ಉಡುಪಿ',
    zone: 'Coastal Zone',
    taluks: [
      { en: 'Udupi', kn: 'ಉಡುಪಿ', lat: 13.3409, lon: 74.7421 },
      { en: 'Kundapura', kn: 'ಕುಂದಾಪುರ', lat: 13.6333, lon: 74.7000 },
      { en: 'Karkala', kn: 'ಕಾರ್ಕಳ', lat: 13.2167, lon: 74.9833 },
      { en: 'Byndoor', kn: 'ಬೈಂದೂರು', lat: 13.8667, lon: 74.6333 }
    ]
  },
  'Bengaluru Rural': {
    kannada: 'ಬೆಂಗಳೂರು ಗ್ರಾಮಾಂತರ',
    zone: 'Eastern Dry Zone',
    taluks: [
      { en: 'Devanahalli', kn: 'ದೇವನಹಳ್ಳಿ', lat: 13.2500, lon: 77.7167 },
      { en: 'Doddaballapura', kn: 'ದೊಡ್ಡಬಳ್ಳಾಪುರ', lat: 13.2846, lon: 77.5684 },
      { en: 'Hosakote', kn: 'ಹೊಸಕೋಟೆ', lat: 13.0667, lon: 77.8000 },
      { en: 'Nelamangala', kn: 'ನೆಲಮಂಗಲ', lat: 13.1000, lon: 77.3833 }
    ]
  },
  'Bengaluru Urban': {
    kannada: 'ಬೆಂಗಳೂರು ನಗರ',
    zone: 'Eastern Dry Zone',
    taluks: [
      { en: 'Bengaluru North', kn: 'ಬೆಂಗಳೂರು ಉತ್ತರ', lat: 13.0400, lon: 77.5900 },
      { en: 'Bengaluru South', kn: 'ಬೆಂಗಳೂರು ದಕ್ಷಿಣ', lat: 12.9000, lon: 77.5800 },
      { en: 'Anekal', kn: 'ಆನೇಕಲ್', lat: 12.7100, lon: 77.6900 },
      { en: 'Yelahanka', kn: 'ಯಲಹಂಕ', lat: 13.1007, lon: 77.5963 }
    ]
  },
  'Kolar': {
    kannada: 'ಕೋಲಾರ',
    zone: 'Eastern Dry Zone',
    taluks: [
      { en: 'Kolar', kn: 'ಕೋಲಾರ', lat: 13.1367, lon: 78.1292 },
      { en: 'Bangarapet', kn: 'ಬಂಗಾರಪೇಟೆ', lat: 12.9900, lon: 78.1800 },
      { en: 'Malur', kn: 'ಮಾಲೂರು', lat: 13.0000, lon: 77.9400 },
      { en: 'Mulbagal', kn: 'ಮುಳಬಾಗಿಲು', lat: 13.1600, lon: 78.4000 },
      { en: 'Srinivaspur', kn: 'ಶ್ರೀನಿವಾಸಪುರ', lat: 13.3400, lon: 78.2100 }
    ]
  },
  'Chikkaballapur': {
    kannada: 'ಚಿಕ್ಕಬಳ್ಳಾಪುರ',
    zone: 'Eastern Dry Zone',
    taluks: [
      { en: 'Chikkaballapur', kn: 'ಚಿಕ್ಕಬಳ್ಳಾಪುರ', lat: 13.4355, lon: 77.7315 },
      { en: 'Gauribidanur', kn: 'ಗೌರಿಬಿದನೂರು', lat: 13.6100, lon: 77.5200 },
      { en: 'Chintamani', kn: 'ಚಿಂತಾಮಣಿ', lat: 13.4000, lon: 78.0500 },
      { en: 'Sidlaghatta', kn: 'ಶಿಡ್ಲಘಟ್ಟ', lat: 13.3900, lon: 77.8600 }
    ]
  },
  'Ramanagara': {
    kannada: 'ರಾಮನಗರ',
    zone: 'Eastern Dry Zone',
    taluks: [
      { en: 'Ramanagara', kn: 'ರಾಮನಗರ', lat: 12.7209, lon: 77.2799 },
      { en: 'Channapatna', kn: 'ಚನ್ನಪಟ್ಟಣ', lat: 12.6500, lon: 77.2100 },
      { en: 'Kanakapura', kn: 'ಕನಕಪುರ', lat: 12.5500, lon: 77.4200 },
      { en: 'Magadi', kn: 'ಮಾಗಡಿ', lat: 12.9600, lon: 77.2200 }
    ]
  },
  'Chamarajanagar': {
    kannada: 'ಚಾಮರಾಜನಗರ',
    zone: 'Southern Dry Zone',
    taluks: [
      { en: 'Chamarajanagar', kn: 'ಚಾಮರಾಜನಗರ', lat: 11.9261, lon: 76.9437 },
      { en: 'Kollegal', kn: 'ಕೊಳ್ಳೇಗಾಲ', lat: 12.1500, lon: 77.1100 },
      { en: 'Gundlupet', kn: 'ಗುಂಡ್ಲುಪೇಟೆ', lat: 11.8100, lon: 76.6900 }
    ]
  },
  'Dakshina Kannada': {
    kannada: 'ದಕ್ಷಿಣ ಕನ್ನಡ',
    zone: 'Coastal Zone',
    taluks: [
      { en: 'Mangaluru', kn: 'ಮಂಗಳೂರು', lat: 12.9141, lon: 74.8560 },
      { en: 'Puttur', kn: 'ಪುತ್ತೂರು', lat: 12.7600, lon: 75.2000 },
      { en: 'Bantwal', kn: 'ಬಂಟ್ವಾಳ', lat: 12.8900, lon: 75.0300 },
      { en: 'Belthangady', kn: 'ಬೆಳ್ತಂಗಡಿ', lat: 12.9800, lon: 75.2700 },
      { en: 'Sullia', kn: 'ಸುಳ್ಯ', lat: 12.5600, lon: 75.3900 }
    ]
  },
  'Uttara Kannada': {
    kannada: 'ಉತ್ತರ ಕನ್ನಡ',
    zone: 'Coastal & Hill Zone',
    taluks: [
      { en: 'Karwar', kn: 'ಕಾರವಾರ', lat: 14.8136, lon: 74.1297 },
      { en: 'Sirsi', kn: 'ಶಿರಸಿ', lat: 14.6200, lon: 74.8300 },
      { en: 'Kumta', kn: 'ಕುಮಟಾ', lat: 14.4200, lon: 74.4200 },
      { en: 'Bhatkal', kn: 'ಭಟ್ಕಳ', lat: 13.9900, lon: 74.5500 },
      { en: 'Haliyal', kn: 'ಹಳಿಯಾಳ', lat: 15.3300, lon: 74.7600 }
    ]
  },
  'Raichur': {
    kannada: 'ರಾಯಚೂರು',
    zone: 'Northeastern Dry Zone',
    taluks: [
      { en: 'Raichur', kn: 'ರಾಯಚೂರು', lat: 16.2120, lon: 77.3439 },
      { en: 'Sindhanur', kn: 'ಸಿಂಧನೂರು', lat: 15.7700, lon: 76.7600 },
      { en: 'Manvi', kn: 'ಮಾನ್ವಿ', lat: 15.9900, lon: 77.0500 },
      { en: 'Lingsugur', kn: 'ಲಿಂಗಸೂಗೂರು', lat: 16.1600, lon: 76.5200 }
    ]
  },
  'Bidar': {
    kannada: 'ಬೀದರ್',
    zone: 'Northeastern Transition Zone',
    taluks: [
      { en: 'Bidar', kn: 'ಬೀದರ್', lat: 17.9104, lon: 77.5199 },
      { en: 'Basavakalyan', kn: 'ಬಸವಕಲ್ಯಾಣ', lat: 17.8700, lon: 76.9500 },
      { en: 'Bhalki', kn: 'ಭಾಲ್ಕಿ', lat: 18.0400, lon: 77.2100 },
      { en: 'Humnabad', kn: 'ಹುಮ್ನಾಬಾದ್', lat: 17.7700, lon: 77.1300 }
    ]
  },
  'Yadgir': {
    kannada: 'ಯಾದಗಿರಿ',
    zone: 'Northeastern Dry Zone',
    taluks: [
      { en: 'Yadgir', kn: 'ಯಾದಗಿರಿ', lat: 16.7702, lon: 77.1376 },
      { en: 'Shahapur', kn: 'ಶಹಾಪುರ', lat: 16.6900, lon: 76.8400 },
      { en: 'Shorapur', kn: 'ಶೋರಾಪುರ', lat: 16.5200, lon: 76.7600 }
    ]
  },
  'Koppal': {
    kannada: 'ಕೊಪ್ಪಳ',
    zone: 'Northern Dry Zone',
    taluks: [
      { en: 'Koppal', kn: 'ಕೊಪ್ಪಳ', lat: 15.3547, lon: 76.1548 },
      { en: 'Gangavathi', kn: 'ಗಂಗಾವತಿ', lat: 15.4300, lon: 76.5300 },
      { en: 'Kushtagi', kn: 'ಕುಷ್ಟಗಿ', lat: 15.7600, lon: 76.2000 },
      { en: 'Yelburga', kn: 'ಯಲಬುರ್ಗಾ', lat: 15.6200, lon: 76.0100 }
    ]
  },
  'Gadag': {
    kannada: 'ಗದಗ',
    zone: 'Northern Dry Zone',
    taluks: [
      { en: 'Gadag', kn: 'ಗದಗ', lat: 15.4315, lon: 75.6355 },
      { en: 'Ron', kn: 'ರೋಣ', lat: 15.7000, lon: 75.7300 },
      { en: 'Shirahatti', kn: 'ಶಿರಹಟ್ಟಿ', lat: 15.2300, lon: 75.5900 },
      { en: 'Nargund', kn: 'ನರಗುಂದ', lat: 15.7200, lon: 75.3800 }
    ]
  },
  'Haveri': {
    kannada: 'ಹಾವೇರಿ',
    zone: 'Northern Transition Zone',
    taluks: [
      { en: 'Haveri', kn: 'ಹಾವೇರಿ', lat: 14.7951, lon: 75.3991 },
      { en: 'Ranebennur', kn: 'ರಾಣೇಬೆನ್ನೂರು', lat: 14.6200, lon: 75.6200 },
      { en: 'Byadgi', kn: 'ಬ್ಯಾಡಗಿ', lat: 14.6800, lon: 75.4900 },
      { en: 'Savanur', kn: 'ಸವಣೂರು', lat: 14.9700, lon: 75.3400 }
    ]
  },
  'Vijayanagara': {
    kannada: 'ವಿಜಯನಗರ',
    zone: 'Northeastern Dry Zone',
    taluks: [
      { en: 'Hosapete', kn: 'ಹೊಸಪೇಟೆ', lat: 15.2689, lon: 76.3909 },
      { en: 'Harapanahalli', kn: 'ಹರಪನಹಳ್ಳಿ', lat: 14.7900, lon: 75.9900 },
      { en: 'Hagaribommanahalli', kn: 'ಹಗರಿಬೊಮ್ಮನಹಳ್ಳಿ', lat: 15.0500, lon: 76.2100 },
      { en: 'Kudligi', kn: 'ಕೂಡ್ಲಿಗಿ', lat: 14.9000, lon: 76.3900 }
    ]
  }
};

function escapeRx(string) {
  return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function matchesExactTerm(text, term) {
  if (!text || !term) return false;
  const escaped = escapeRx(term.trim());
  // Word boundary that supports Kannada unicode characters and English
  const rx = new RegExp('(^|[^a-zA-Z0-9\\u0C80-\\u0CFF])' + escaped + '([^a-zA-Z0-9\\u0C80-\\u0CFF]|$)', 'i');
  return rx.test(text);
}

const LOCATION_ALIASES = {
  'bangalore': 'Bengaluru Urban',
  'bengaluru': 'Bengaluru Urban',
  'hubli': 'Hubballi',
  'belgaum': 'Belagavi',
  'gulbarga': 'Kalaburagi',
  'bijapur': 'Vijayapura',
  'bellary': 'Ballari',
  'shimoga': 'Shivamogga',
  'chikmagalur': 'Chikkamagaluru',
  'tumkur': 'Tumakuru',
  'mysore': 'Mysuru',
  'mangalore': 'Mangaluru',
  'coorg': 'Kodagu',
  'hospet': 'Hosapete',
  'mercara': 'Madikeri'
};

function resolveKarnatakaLocation(query) {
  if (!query) query = 'Hassan';
  let cleanQ = String(query).trim();

  // Apply common alternate spelling aliases cleanly
  for (const [alias, canonical] of Object.entries(LOCATION_ALIASES)) {
    if (matchesExactTerm(cleanQ, alias)) {
      cleanQ = cleanQ.replace(new RegExp(escapeRx(alias), 'ig'), canonical);
    }
  }

  // 1. Check if query matches any District first
  for (const [distName, distObj] of Object.entries(KARNATAKA_DISTRICTS_TALUKS)) {
    if (matchesExactTerm(cleanQ, distName) || matchesExactTerm(cleanQ, distObj.kannada)) {
      // Find matching taluk within this district (prioritize taluk name not identical to district)
      for (const t of distObj.taluks) {
        if (t.en.toLowerCase() !== distName.toLowerCase() && (matchesExactTerm(cleanQ, t.en) || matchesExactTerm(cleanQ, t.kn))) {
          return {
            district: distName,
            districtKn: distObj.kannada,
            taluk: t.en,
            talukKn: t.kn,
            lat: t.lat,
            lon: t.lon,
            zone: distObj.zone,
            isTaluk: true,
            matched: true
          };
        }
      }
      // If headquarter taluk is specifically mentioned
      for (const t of distObj.taluks) {
        if (matchesExactTerm(cleanQ, t.en) || matchesExactTerm(cleanQ, t.kn)) {
          return {
            district: distName,
            districtKn: distObj.kannada,
            taluk: t.en,
            talukKn: t.kn,
            lat: t.lat,
            lon: t.lon,
            zone: distObj.zone,
            isTaluk: false,
            matched: true
          };
        }
      }
      const defTaluk = distObj.taluks[0];
      return {
        district: distName,
        districtKn: distObj.kannada,
        taluk: defTaluk.en,
        talukKn: defTaluk.kn,
        lat: defTaluk.lat,
        lon: defTaluk.lon,
        zone: distObj.zone,
        isTaluk: false,
        matched: true
      };
    }
  }

  // 2. Search taluk names across all districts
  for (const [distName, distObj] of Object.entries(KARNATAKA_DISTRICTS_TALUKS)) {
    for (const t of distObj.taluks) {
      if (matchesExactTerm(cleanQ, t.en) || matchesExactTerm(cleanQ, t.kn)) {
        return {
          district: distName,
          districtKn: distObj.kannada,
          taluk: t.en,
          talukKn: t.kn,
          lat: t.lat,
          lon: t.lon,
          zone: distObj.zone,
          isTaluk: true,
          matched: true
        };
      }
    }
  }

  // 3. Fallback to Hassan (marked matched: false so weather geocoding can check custom places)
  return {
    district: 'Hassan',
    districtKn: 'ಹಾಸನ',
    taluk: 'Hassan',
    talukKn: 'ಹಾಸನ',
    lat: 13.0033,
    lon: 76.1004,
    zone: 'Southern Transition Zone',
    isTaluk: false,
    matched: false
  };
}

const DISTRICT_DATA = Object.fromEntries(
  Object.entries(KARNATAKA_DISTRICTS_TALUKS).map(([k, v]) => [
    k,
    {
      lat: v.taluks[0].lat,
      lon: v.taluks[0].lon,
      kannada: v.kannada,
      zone: v.zone
    }
  ])
);

const CROP_PROFILES = {
  'Red Gram (Tur / Pigeonpea)': {
    kannadaName: 'ತೊಗರಿ (Tur / Red Gram)',
    botanicalName: 'Cajanus cajan',
    category: 'Pulses (ದ್ವಿದಳ ಧಾನ್ಯ)',
    localKarnatakaRelevance: 'The undisputed gold of Hyderabad-Karnataka / Kalyana-Karnataka belt. Kalaburagi is the registered GI-tagged Tur bowl of Karnataka.',
    seasons: ['kharif'],
    soils: ['black_regur', 'red_loamy', 'loamy', 'alluvial'],
    idealNPK: { n: [20, 35], p: [50, 75], k: [20, 40] },
    idealPH: [6.5, 7.8],
    waterRequirement: 'Moderate (500 - 650 mm)',
    dailyWaterConsumptionMm: 3.8,
    criticalStages: ['Branching', 'Flowering', 'Pod filling'],
    summary: 'Premier rainfed pulse crop fixing atmospheric nitrogen; deep taproot system thrives in North Karnataka black and red soils.',
    simpleInstructionEn: 'Maintain 90-120cm row spacing. Nip growing tips at 45-50 days to encourage extensive branching and pod bearing.',
    simpleInstructionKn: 'ಸಾಲುಗಳ ನಡುವೆ ೯೦-೧೨೦ ಸೆಂ.ಮೀ ಅಂತರವಿರಲಿ. ೪೫ ದಿನಕ್ಕೆ ತುದಿ ಚಿವುಟುವುದರಿಂದ ಹೆಚ್ಚಿನ ಕವಲುಗಳು ಬಂದು ಇಳುವರಿ ದುಪ್ಪಟ್ಟಾಗುತ್ತದೆ.'
  },
  'Finger Millet (Ragi)': {
    kannadaName: 'ರಾಗಿ (Ragi)',
    botanicalName: 'Eleusine coracana',
    category: 'Millets / Coarse Cereals (ಕಿರುಧಾನ್ಯ)',
    localKarnatakaRelevance: 'Primary staple of Southern Karnataka (Hassan, Mandya, Tumakuru). Extremely drought-resilient and nutritious.',
    seasons: ['kharif', 'rabi'],
    soils: ['red_loamy', 'laterite', 'loamy', 'sandy'],
    idealNPK: { n: [40, 80], p: [25, 45], k: [25, 50] },
    idealPH: [5.5, 7.5],
    waterRequirement: 'Low to Moderate (350 - 450 mm)',
    dailyWaterConsumptionMm: 3.5,
    criticalStages: ['Tillering', 'Flowering / Panicle emergence', 'Grain filling'],
    summary: 'Hardy drought-resistant crop ideal for red loamy soils with low to moderate nitrogen requirements.',
    simpleInstructionEn: 'Prepare soil well; sow seeds 2-3 cm deep. High drought tolerance with low water need.',
    simpleInstructionKn: 'ಭೂಮಿಯನ್ನು ಚೆನ್ನಾಗಿ ಉಳುಮೆ ಮಾಡಿ ೨-೩ ಸೆಂ.ಮೀ ಆಳದಲ್ಲಿ ಬಿತ್ತಿ. ರಾಗಿಗೆ ಕಡಿಮೆ ನೀರಿದ್ದರೂ ಉತ್ತಮ ಇಳುವರಿ ಬರುತ್ತದೆ.'
  },
  'Paddy (Rice)': {
    kannadaName: 'ಭತ್ತ (Paddy / Rice)',
    botanicalName: 'Oryza sativa',
    category: 'Cereals (ಧಾನ್ಯ)',
    localKarnatakaRelevance: 'Grown extensively in Cauvery & Hemavathi river basins, coastal plains, and canal-irrigated command belts.',
    seasons: ['kharif', 'rabi'],
    soils: ['clayey', 'alluvial', 'loamy'],
    idealNPK: { n: [80, 150], p: [40, 80], k: [40, 80] },
    idealPH: [5.5, 7.2],
    waterRequirement: 'High (1100 - 1400 mm)',
    dailyWaterConsumptionMm: 7.5,
    criticalStages: ['Panicle initiation', 'Flowering', 'Milk stage'],
    summary: 'Thrives in water-retentive clayey or alluvial soils with high nitrogen and sustained moisture.',
    simpleInstructionEn: 'Level field for uniform water standing. Apply nitrogen fertilizer in two split doses.',
    simpleInstructionKn: 'ಗದ್ದೆಯಲ್ಲಿ ಸಮನಾಗಿ ನೀರು ನಿಲ್ಲಿಸಿ. ರೋಗ ಬರದಂತೆ ನಿಗದಿತ ಅಂತರದಲ್ಲಿ ನಾಟಿ ಮಾಡಿ.'
  },
  'Maize (Corn)': {
    kannadaName: 'ಮೆಕ್ಕೆಜೋಳ (Maize / Corn)',
    botanicalName: 'Zea mays',
    category: 'Cereals (ಧಾನ್ಯ)',
    localKarnatakaRelevance: 'Major high-yielding commercial crop in Hassan, Davangere, Belagavi, and Haveri districts.',
    seasons: ['kharif', 'rabi', 'zaid'],
    soils: ['red_loamy', 'loamy', 'alluvial', 'black_regur'],
    idealNPK: { n: [100, 150], p: [50, 75], k: [40, 60] },
    idealPH: [6.0, 7.5],
    waterRequirement: 'Moderate (500 - 650 mm)',
    dailyWaterConsumptionMm: 5.0,
    criticalStages: ['Tasseling', 'Silking', 'Grain formation'],
    summary: 'High feeder cereal requiring fertile, well-drained loamy soils and warm growing conditions.',
    simpleInstructionEn: 'Maintain 60cm row spacing; ensure drainage to avoid water logging near stem base.',
    simpleInstructionKn: 'ಸಾಲುಗಳ ನಡುವೆ ೬೦ ಸೆಂ.ಮೀ ಅಂತರವಿರಲಿ. ಬುಡದಲ್ಲಿ ನೀರು ನಿಲ್ಲದಂತೆ ಬಸಿಗಾಲುವೆ ಇರಲಿ.'
  },
  'Cotton': {
    kannadaName: 'ಹತ್ತಿ (Cotton)',
    botanicalName: 'Gossypium hirsutum',
    category: 'Commercial / Fiber (ವಾಣಿಜ್ಯ ಬೆಳೆ)',
    localKarnatakaRelevance: 'Predominantly grown across the North Karnataka black soil belts (Dharwad, Belagavi, Ballari, Raichur).',
    seasons: ['kharif'],
    soils: ['black_regur', 'alluvial', 'loamy'],
    idealNPK: { n: [80, 130], p: [40, 60], k: [40, 70] },
    idealPH: [6.5, 8.0],
    waterRequirement: 'Moderate to High (600 - 800 mm)',
    dailyWaterConsumptionMm: 5.5,
    criticalStages: ['Square formation', 'Flowering', 'Boll development'],
    summary: 'Deep-rooted commercial fiber crop requiring deep, moisture-retaining black soil and warm temperatures.',
    simpleInstructionEn: 'Ideal for deep black soils. Monitor regularly for sucking pests and bollworms.',
    simpleInstructionKn: 'ಕಪ್ಪು ಎರೇ ಮಣ್ಣಿನಲ್ಲಿ ಉತ್ತಮವಾಗಿ ಬೆಳೆಯುತ್ತದೆ. ಕಾಯಿಕೊರೆಯುವ ಹುಳುಗಳಿಂದ ರಕ್ಷಿಸಿ.'
  },
  'Groundnut (Peanut)': {
    kannadaName: 'ಕಡಲೆಕಾಯಿ (Groundnut / Shenga)',
    botanicalName: 'Arachis hypogaea',
    category: 'Oilseeds / Legumes (ಎಣ್ಣೆಕಾಳು)',
    localKarnatakaRelevance: 'Widespread in rainfed sandy-loam tracts of Tumakuru, Chitradurga, and Belagavi.',
    seasons: ['kharif', 'rabi', 'zaid'],
    soils: ['red_loamy', 'sandy', 'loamy'],
    idealNPK: { n: [20, 40], p: [40, 70], k: [30, 60] },
    idealPH: [6.0, 7.0],
    waterRequirement: 'Moderate (450 - 550 mm)',
    dailyWaterConsumptionMm: 4.0,
    criticalStages: ['Flowering', 'Pegging', 'Pod development'],
    summary: 'Nitrogen-fixing legume; prefers friable, well-aerated sandy-loam soil for optimal peg penetration.',
    simpleInstructionEn: 'Keep soil loose so pegs enter easily. Provide light irrigation at pod filling stage.',
    simpleInstructionKn: 'ಕಾಯಿ ಚೆನ್ನಾಗಿ ಮಣ್ಣಿನಲ್ಲಿ ಕಟ್ಟಲು ಮಣ್ಣು ಸಡಿಲವಾಗಿರಬೇಕು. ಹೂ ಬಿಡುವಾಗ ಲಘು ನೀರು ಕೊಡಿ.'
  },
  'Coffee (Arabica / Robusta)': {
    kannadaName: 'ಕಾಫಿ (Coffee)',
    botanicalName: 'Coffea arabica / canephora',
    category: 'Plantation (ತೋಟಗಾರಿಕಾ ಬೆಳೆ)',
    localKarnatakaRelevance: 'The jewel of Malnad region (Chikkamagaluru, Kodagu, and Sakleshpur in Hassan district).',
    seasons: ['whole_year'],
    soils: ['laterite', 'red_loamy'],
    idealNPK: { n: [80, 120], p: [40, 80], k: [80, 120] },
    idealPH: [5.5, 6.5],
    waterRequirement: 'High, well-distributed (1200 - 1800 mm)',
    dailyWaterConsumptionMm: 4.8,
    criticalStages: ['Blossom showers (March)', 'Backing showers', 'Berry expansion'],
    summary: 'Shade-grown plantation crop indigenous to Western Ghats lateritic soils; requires gentle drainage and forest humus.',
    simpleInstructionEn: 'Maintain two-tier shade trees. Ensure blossom irrigation in March if summer rains delay.',
    simpleInstructionKn: 'ಮಲೆನಾಡಿನ ನೆರಳಿನ ತೋಟಗಳಲ್ಲಿ ಉತ್ತಮ. ಮಾರ್ಚ್‌ನಲ್ಲಿ ಹೂ ಮಳೆ ಬರದಿದ್ದರೆ ತುಂತುರು ನೀರಾವರಿ ಒದಗಿಸಿ.'
  },
  'Chickpea (Bengal Gram)': {
    kannadaName: 'ಕಡಲೆ (Bengal Gram / Chana)',
    botanicalName: 'Cicer arietinum',
    category: 'Pulses (ದ್ವಿದಳ ಧಾನ್ಯ)',
    localKarnatakaRelevance: 'Major post-monsoon Rabi crop cultivated extensively in Dharwad, Belagavi, and Kalaburagi black soils.',
    seasons: ['rabi'],
    soils: ['black_regur', 'loamy'],
    idealNPK: { n: [15, 30], p: [35, 60], k: [20, 40] },
    idealPH: [6.0, 7.8],
    waterRequirement: 'Low (250 - 350 mm)',
    dailyWaterConsumptionMm: 2.8,
    criticalStages: ['Pre-flowering', 'Pod formation'],
    summary: 'Cool-season legume requiring residual moisture in heavy black soils; fixes atmospheric nitrogen.',
    simpleInstructionEn: 'Grown on residual soil moisture during winter. Does not need excess surface watering.',
    simpleInstructionKn: 'ಹಿಂಗಾರಿನಲ್ಲಿ ಮಣ್ಣಿನ ತೇವಾಂಶದಲ್ಲೇ ಬೆಳೆಯುತ್ತದೆ. ಹೆಚ್ಚು ನೀರು ಹಾಯಿಸಬೇಡಿ.'
  },
  'Sorghum (Jowar)': {
    kannadaName: 'ಜೋಳ (Jowar / Sorghum)',
    botanicalName: 'Sorghum bicolor',
    category: 'Millets / Coarse Cereals (ಕಿರುಧಾನ್ಯ)',
    localKarnatakaRelevance: 'The primary staple food grain of North Karnataka; cultivated across both Kharif and Rabi.',
    seasons: ['kharif', 'rabi'],
    soils: ['black_regur', 'red_loamy', 'loamy'],
    idealNPK: { n: [50, 90], p: [30, 50], k: [25, 45] },
    idealPH: [6.0, 7.5],
    waterRequirement: 'Low to Moderate (350 - 500 mm)',
    dailyWaterConsumptionMm: 3.8,
    criticalStages: ['Knee-high', 'Booting', 'Grain milk stage'],
    summary: 'Exceptional drought tolerance; highly suitable for rainfed tracts with clay or loamy profiles.',
    simpleInstructionEn: 'Highly drought resilient. Excellent source of food grain and livestock fodder.',
    simpleInstructionKn: 'ಅತ್ಯಂತ ಬರ ನಿರೋಧಕ ಬೆಳೆ. ಕಡಿಮೆ ಖರ್ಚಿನಲ್ಲಿ ಉತ್ತಮ ಧಾನ್ಯ ಮತ್ತು ದನಗಳಿಗೆ ಮೇವು ಸಿಗುತ್ತದೆ.'
  },
  'Sugarcane': {
    kannadaName: 'ಕಬ್ಬು (Sugarcane)',
    botanicalName: 'Saccharum officinarum',
    category: 'Cash / Perennial (ವಾಣಿಜ್ಯ ವಾರ್ಷಿಕ)',
    localKarnatakaRelevance: 'Prominent along river basins and canal command areas (Mandya, Belagavi, Bagalkot, Hassan Hemavathi belt).',
    seasons: ['whole_year', 'kharif'],
    soils: ['alluvial', 'loamy', 'black_regur', 'clayey'],
    idealNPK: { n: [150, 250], p: [60, 100], k: [80, 150] },
    idealPH: [6.5, 7.8],
    waterRequirement: 'Very High (1500 - 2200 mm)',
    dailyWaterConsumptionMm: 8.5,
    criticalStages: ['Formative phase', 'Grand growth phase', 'Ripening'],
    summary: 'Heavy nutrient and water demanding annual crop; thrives in rich alluvial and clay loams with constant irrigation.',
    simpleInstructionEn: 'Requires regular canal or drip water. Earth up rows after 90 days of planting.',
    simpleInstructionKn: 'ಹೆಚ್ಚು ನೀರು ಮತ್ತು ಗೊಬ್ಬರ ಅಗತ್ಯವಿರುತ್ತದೆ. ನಾಟಿಯಾದ ೯೦ ದಿನಗಳ ನಂತರ ಸಾಲಿಗೆ ಮಣ್ಣು ಏರಿಸಿ.'
  },
  'Sunflower': {
    kannadaName: 'ಸೂರ್ಯಕಾಂತಿ (Sunflower)',
    botanicalName: 'Helianthus annuus',
    category: 'Oilseeds (ಎಣ್ಣೆಕಾಳು)',
    localKarnatakaRelevance: 'Karnataka is among the leading sunflower producing states in India, centered in dry interior districts.',
    seasons: ['kharif', 'rabi', 'zaid'],
    soils: ['black_regur', 'loamy', 'alluvial'],
    idealNPK: { n: [50, 80], p: [45, 70], k: [30, 50] },
    idealPH: [6.5, 7.5],
    waterRequirement: 'Moderate (450 - 550 mm)',
    dailyWaterConsumptionMm: 4.2,
    criticalStages: ['Button stage', 'Flowering', 'Seed development'],
    summary: 'Deep taproot system allows moisture extraction from deeper soil layers; prefers neutral to slightly alkaline soils.',
    simpleInstructionEn: 'Deep rooted crop. Ensure adequate irrigation when flower heads form and seeds fill.',
    simpleInstructionKn: 'ಹೂವು ಅರಳುವ ಮತ್ತು ಕಾಳು ತುಂಬುವ ಸಮಯದಲ್ಲಿ ನೀರಿನ ಕೊರತೆಯಾಗದಂತೆ ನೋಡಿಕೊಳ್ಳಿ.'
  }
};

/**
 * Evaluates inputs and returns scored crop recommendations
 */
function evaluateCrop(inputs) {
  const {
    soilType = 'red_loamy',
    season = 'kharif',
    location = 'Hassan, Karnataka',
    nitrogen = null,
    phosphorus = null,
    potassium = null,
    ph = null
  } = inputs;

  const locInfo = resolveKarnatakaLocation(location || 'Hassan');
  const dist = locInfo.district;
  const taluk = locInfo.taluk || '';
  const scores = [];

  // Regional Zone Categories
  const isNorthKarnataka = ['Kalaburagi', 'Vijayapura', 'Bagalkot', 'Belagavi', 'Dharwad', 'Ballari', 'Bidar', 'Yadgir', 'Raichur', 'Koppal', 'Gadag', 'Haveri', 'Vijayanagara'].includes(dist);
  const isMalnadPlantation = ['Chikkamagaluru', 'Kodagu'].includes(dist) || taluk.toLowerCase().includes('sakleshpur');
  const isCoastal = ['Udupi', 'Dakshina Kannada', 'Uttara Kannada'].includes(dist);
  const isSouthernDryZone = ['Hassan', 'Mandya', 'Tumakuru', 'Mysuru', 'Bengaluru Rural', 'Bengaluru Urban', 'Kolar', 'Chikkaballapur', 'Ramanagara', 'Chamarajanagar', 'Chitradurga'].includes(dist);
  const isCentralZone = ['Davangere', 'Shivamogga'].includes(dist);

  for (const [cropName, profile] of Object.entries(CROP_PROFILES)) {
    let score = 0;
    const matchReasons = [];

    // 1. Season Matching (+35 / -35)
    if (profile.seasons.includes(season) || profile.seasons.includes('whole_year')) {
      score += 35;
      matchReasons.push(`Naturally suited for the ${season.toUpperCase()} cultivation window`);
    } else {
      score -= 35; // Strict seasonal penalty
    }

    // 2. Soil Texture Matching (+30 / -20)
    if (profile.soils.includes(soilType)) {
      score += 30;
      matchReasons.push(`Thrives in ${soilType.replace('_', ' ')} soil profile`);
    } else {
      score -= 20;
    }

    // 3. Regional Agro-Climatic Alignment & Penalties
    if (cropName.includes('Finger Millet')) {
      if (isSouthernDryZone) {
        score += 25;
        matchReasons.push('Premier staple crop of Southern Karnataka dry tracts');
      } else if (isNorthKarnataka) {
        score -= 40; // Heavy penalty: Ragi is not an agronomic fit for North Karnataka
      } else if (isCoastal) {
        score -= 40; // Heavy penalty: High coastal rainfall (>3000mm) causes lodging/mold in Ragi
      } else if (isMalnadPlantation && soilType === 'laterite') {
        score -= 35; // Heavy penalty: Mountain laterite slopes are meant for coffee/spices
      }
    } else if (cropName.includes('Coffee')) {
      if (isMalnadPlantation) {
        score += 35;
        matchReasons.push('Indigenous coffee plantation tract of Western Ghats');
      } else if (dist === 'Shivamogga' || taluk.toLowerCase().includes('sakleshpur')) {
        score += 25;
        matchReasons.push('High-elevation Malnad coffee belt');
      } else {
        score -= 40; // Coffee cannot be grown in hot dry plains or heavy clay plains
      }
    } else if (cropName.includes('Red Gram')) {
      if (dist === 'Kalaburagi' || dist === 'Vijayapura' || dist === 'Bagalkot') {
        score += 30;
        matchReasons.push('Registered GI zone / Premier Tur bowl of Kalyana-Karnataka');
      } else if (isNorthKarnataka) {
        score += 20;
        matchReasons.push('Major high-value rainfed pulse of North Karnataka');
      }
    } else if (cropName.includes('Cotton')) {
      if (isNorthKarnataka && soilType === 'black_regur') {
        score += 30;
        matchReasons.push('Leading commercial cash crop of North Karnataka black soil belts');
      } else if (isNorthKarnataka) {
        score += 15;
      } else {
        score -= 20; // Not suitable for high rainfall or acidic plantation soils
      }
    } else if (cropName.includes('Chickpea')) {
      if (isNorthKarnataka && season === 'rabi') {
        score += 30;
        matchReasons.push('Premier post-monsoon Rabi pulse of Northern Karnataka black soils');
      } else if (season === 'rabi') {
        score += 10;
      }
    } else if (cropName.includes('Sorghum')) {
      if (isNorthKarnataka) {
        score += 25;
        matchReasons.push('Primary staple grain of North Karnataka arid tracts');
      } else if (dist === 'Davangere' || dist === 'Chitradurga') {
        score += 15;
      }
    } else if (cropName.includes('Maize')) {
      if (dist === 'Davangere' || dist === 'Belagavi' || dist === 'Hassan') {
        score += 25;
        matchReasons.push('Karnataka maize bowl district with high yield productivity');
      } else if (isCentralZone) {
        score += 15;
      }
    } else if (cropName.includes('Paddy')) {
      if (isCoastal) {
        score += 35;
        matchReasons.push('Primary coastal kharif crop with high seasonal rainfall');
      } else if (dist === 'Mandya' || dist === 'Mysuru' || dist === 'Shivamogga') {
        score += 25;
        matchReasons.push('Command area river basin with intensive irrigation');
      }
    } else if (cropName.includes('Groundnut')) {
      if (dist === 'Tumakuru' || dist === 'Chitradurga' || dist === 'Ballari') {
        score += 25;
        matchReasons.push('Ideal rainfed sandy-loam oilseed belt');
      }
    } else if (cropName.includes('Sugarcane')) {
      if (dist === 'Mandya' || dist === 'Belagavi' || dist === 'Bagalkot') {
        score += 25;
        matchReasons.push('Prominent sugar belt with irrigation infrastructure');
      }
    } else if (cropName.includes('Sunflower')) {
      if (dist === 'Bagalkot' || dist === 'Vijayapura' || dist === 'Chitradurga') {
        score += 25;
        matchReasons.push('Dryland oilseed belt');
      }
    }

    // 4. N-P-K Nutrient Scoring (ONLY if explicitly provided by farmer)
    const hasN = nitrogen != null && !isNaN(Number(nitrogen)) && Number(nitrogen) > 0;
    const hasP = phosphorus != null && !isNaN(Number(phosphorus)) && Number(phosphorus) > 0;
    const hasK = potassium != null && !isNaN(Number(potassium)) && Number(potassium) > 0;

    if (hasN || hasP || hasK) {
      if (hasN) {
        const n = Number(nitrogen);
        const [minN, maxN] = profile.idealNPK.n;
        if (n >= minN && n <= maxN) {
          score += 12;
          matchReasons.push(`Soil Nitrogen (${n} kg/ha) matches target [${minN}-${maxN}]`);
        } else {
          const d = Math.min(Math.abs(n - minN), Math.abs(n - maxN));
          score += Math.max(0, 12 - (d / 10));
        }
      }
      if (hasP) {
        const p = Number(phosphorus);
        const [minP, maxP] = profile.idealNPK.p;
        if (p >= minP && p <= maxP) {
          score += 8;
          matchReasons.push(`Phosphorus (${p} kg/ha) satisfies requirement [${minP}-${maxP}]`);
        }
      }
      if (hasK) {
        const k = Number(potassium);
        const [minK, maxK] = profile.idealNPK.k;
        if (k >= minK && k <= maxK) {
          score += 8;
          matchReasons.push(`Potassium (${k} kg/ha) satisfies target [${minK}-${maxK}]`);
        }
      }
    } else {
      score += 10;
      matchReasons.push('Evaluated via soil texture, season cycle & regional agro-ecological suitability.');
    }

    // 5. pH Scoring
    if (ph != null && !isNaN(Number(ph)) && Number(ph) > 0) {
      const phVal = Number(ph);
      const [minPh, maxPh] = profile.idealPH;
      if (phVal >= minPh && phVal <= maxPh) {
        score += 8;
        matchReasons.push(`Soil pH (${phVal}) falls within ideal range (${minPh} - ${maxPh})`);
      } else {
        score -= 6;
      }
    }

    scores.push({
      crop: cropName,
      profile,
      rawScore: Math.round(score),
      matchReasons
    });
  }

  // Sort descending
  scores.sort((a, b) => b.rawScore - a.rawScore);

  const hasAnyNPK = (nitrogen != null && !isNaN(Number(nitrogen)) && Number(nitrogen) > 0)
    || (phosphorus != null && !isNaN(Number(phosphorus)) && Number(phosphorus) > 0)
    || (potassium != null && !isNaN(Number(potassium)) && Number(potassium) > 0);
  const maxTheoretical = (hasAnyNPK ? 128 : 110) + (ph != null && !isNaN(Number(ph)) && Number(ph) > 0 ? 8 : 0);

  const normalizeScore = (raw) => {
    const pct = Math.round((Math.max(0, raw) / maxTheoretical) * 100);
    return Math.min(98, Math.max(45, pct));
  };

  scores.forEach(s => {
    s.score = normalizeScore(s.rawScore);
  });

  const topMatch = scores[0];
  const alternatives = scores.slice(1, 4).map(s => s.crop);
  const topCandidates = scores.slice(0, 4).map(s => ({
    crop: s.crop,
    kannadaName: s.profile.kannadaName,
    score: s.score
  }));

  const explanations = [
    `Recommended crop '${topMatch.crop}' achieved the highest agronomic compatibility (${topMatch.score}/100) for your ${soilType.replace('_', ' ')} soil, ${season.toUpperCase()} window, and ${dist} agro-climatic zone.`,
    ...topMatch.matchReasons.slice(0, 3),
    `Agronomic summary: ${topMatch.profile.summary}`
  ];

  return {
    crop: topMatch.crop,
    profile: topMatch.profile,
    score: topMatch.score,
    explanation: explanations,
    suitableAlternatives: alternatives,
    topCandidates,
    evaluatedAt: new Date().toISOString()
  };
}

function decodeWeatherCode(code) {
  if (code === 0) return { textEn: 'Clear Skies', textKn: 'ಬಿಸಿಲು / ನಿರ್ಮಲ ಆಕಾಶ', icon: '☀️' };
  if (code === 1 || code === 2) return { textEn: 'Partly Cloudy', textKn: 'ಭಾಗಶಃ ಮೋಡ', icon: '⛅' };
  if (code === 3) return { textEn: 'Overcast', textKn: 'ಮೋಡ ಕವಿದ ವಾತಾವರಣ', icon: '☁️' };
  if (code >= 45 && code <= 48) return { textEn: 'Foggy / Mist', textKn: 'ದಟ್ಟ ಮಂಜು', icon: '🌫️' };
  if (code >= 51 && code <= 55) return { textEn: 'Light Drizzle', textKn: 'ತುಂತುರು ಮಳೆ', icon: '🌦️' };
  if (code >= 61 && code <= 65) return { textEn: 'Moderate Rain', textKn: 'ಸಾಧಾರಣ ಮಳೆ', icon: '🌧️' };
  if (code >= 80 && code <= 82) return { textEn: 'Scattered Showers', textKn: 'ಚದುರಿದ ಮಳೆ', icon: '🌧️' };
  if (code >= 95) return { textEn: 'Thunderstorm', textKn: 'ಗುಡುಗು ಸಹಿತ ಮಳೆ', icon: '⛈️' };
  return { textEn: 'Mild Weather', textKn: 'ಸಾಧಾರಣ ಹವಾಮಾನ', icon: '🌤️' };
}

function formatWeatherTimestamp(isoStr) {
  if (!isoStr) return 'Live Model';
  try {
    const dt = new Date(isoStr);
    if (Number.isNaN(dt.getTime())) return isoStr;
    return dt.toLocaleString('en-IN', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit', hour12: true });
  } catch (e) {
    return isoStr;
  }
}

async function fetchDistrictWeather(locationInput) {
  let customGeo = null;
  let locationName = typeof locationInput === 'string' ? locationInput : (locationInput && locationInput.label) || 'Hassan';

  if (locationInput && typeof locationInput === 'object' && typeof locationInput.lat === 'number' && typeof locationInput.lon === 'number') {
    customGeo = {
      lat: locationInput.lat,
      lon: locationInput.lon,
      displayName: locationInput.label || 'Your GPS Farm Location',
      districtName: locationInput.label || 'GPS Location',
      talukName: null,
      kannadaName: 'ನಿಮ್ಮ ಸ್ಥಳ',
      zone: 'Live GPS Coordinates'
    };
  }

  let locInfo = resolveKarnatakaLocation(locationName);

  // If query is not in our Karnataka dictionary, geocode via Open-Meteo Geocoding API
  if (!customGeo && !locInfo.matched && typeof locationName === 'string' && locationName.trim().length >= 2) {
    try {
      const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(locationName.trim())}&count=5&language=en&format=json`;
      const geoRes = await fetch(geoUrl);
      if (geoRes.ok) {
        const geoJson = await geoRes.json();
        const results = geoJson.results || [];
        const best = results.find(r => r.country_code === 'IN' && r.admin1 === 'Karnataka')
          || results.find(r => r.country_code === 'IN')
          || results[0];
        if (best) {
          customGeo = {
            lat: best.latitude,
            lon: best.longitude,
            displayName: [best.name, best.admin1, best.country].filter(Boolean).join(', '),
            districtName: best.name,
            talukName: null,
            kannadaName: best.admin1 || 'India',
            zone: best.admin1 ? `${best.admin1} Region` : 'Live Geocoded Location'
          };
        }
      }
    } catch (e) {
      // Fallback to locInfo if geocoding fails
    }
  }

  const targetLat = customGeo ? customGeo.lat : locInfo.lat;
  const targetLon = customGeo ? customGeo.lon : locInfo.lon;
  const cleanDisplay = customGeo
    ? customGeo.displayName
    : (locInfo.isTaluk && locInfo.taluk.toLowerCase() !== locInfo.district.toLowerCase()
      ? `${locInfo.taluk}, ${locInfo.district}, Karnataka`
      : `${locInfo.district}, Karnataka`);

  const fallback = getFallbackWeather(customGeo ? customGeo.districtName : locInfo.district);
  const fallbackData = {
    ...fallback,
    location: cleanDisplay,
    displayName: cleanDisplay,
    districtName: customGeo ? customGeo.districtName : locInfo.district,
    talukName: customGeo ? null : (locInfo.isTaluk ? locInfo.taluk : null),
    kannadaName: customGeo ? customGeo.kannadaName : (locInfo.isTaluk ? locInfo.talukKn : locInfo.districtKn),
    lat: targetLat,
    lon: targetLon,
    zone: customGeo ? customGeo.zone : locInfo.zone
  };

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 9000);

  try {
    const params = new URLSearchParams({
      latitude: String(targetLat),
      longitude: String(targetLon),
      current: 'temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m,wind_direction_10m,pressure_msl,surface_pressure',
      daily: 'weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,precipitation_sum',
      timezone: 'auto',
      forecast_days: '5'
    });
    const response = await fetch(`https://api.open-meteo.com/v1/forecast?${params.toString()}`, {
      headers: { Accept: 'application/json' },
      signal: controller.signal
    });

    if (!response.ok) {
      throw new Error(`Weather API returned status ${response.status}`);
    }

    const data = await response.json();
    const current = data.current;
    const daily = data.daily;
    if (!current || !daily || !Array.isArray(daily.time)) {
      throw new Error('Open-Meteo returned incomplete weather data');
    }

    const condition = decodeWeatherCode(current.weather_code);
    const forecast = daily.time.map((date, index) => ({
      day: index === 0 ? 'Today' : new Date(`${date}T00:00:00`).toLocaleDateString('en-IN', { weekday: 'short' }),
      date,
      maxTemp: daily.temperature_2m_max[index],
      minTemp: daily.temperature_2m_min[index],
      rainChance: daily.precipitation_probability_max[index] ?? 0,
      rainMm: daily.precipitation_sum ? (daily.precipitation_sum[index] ?? 0) : 0,
      weatherCode: daily.weather_code[index] ?? 0
    }));

    return {
      ...fallbackData,
      location: cleanDisplay,
      displayName: cleanDisplay,
      temperature: current.temperature_2m,
      apparentTemperature: current.apparent_temperature,
      humidity: current.relative_humidity_2m,
      precipitation: current.precipitation ?? 0,
      rainChance: forecast[0]?.rainChance ?? 0,
      windSpeed: current.wind_speed_10m,
      pressure: Math.round(current.pressure_msl ?? current.surface_pressure ?? 1012),
      conditionText: condition.textEn,
      conditionKn: condition.textKn,
      icon: condition.icon,
      forecast: forecast.map((day, index) => {
        const dayCondition = decodeWeatherCode(day.weatherCode);
        const date = new Date(`${day.date}T00:00:00`);
        return {
          dayName: index === 0 ? 'Today' : day.day,
          date: Number.isNaN(date.getTime()) ? day.date : date.toLocaleDateString('en-IN', {
            month: 'short',
            day: 'numeric'
          }),
          maxTemp: day.maxTemp,
          minTemp: day.minTemp,
          rainChance: day.rainChance,
          rainMm: day.rainMm,
          icon: dayCondition.icon
        };
      }),
      isLive: true,
      observationTime: formatWeatherTimestamp(current.time)
    };
  } catch (error) {
    console.warn('Live weather unavailable; using regional fallback:', error);
    return fallbackData;
  } finally {
    clearTimeout(timeoutId);
  }
}

function getFallbackWeather(districtName) {
  const district = DISTRICT_DATA[districtName] || DISTRICT_DATA['Hassan'];
  const baselines = {
    'Hassan': { temp: 26.8, hum: 64, rain: 20, wind: 11.4, condEn: 'Partly Cloudy', condKn: 'ಭಾಗಶಃ ಮೋಡ', icon: '⛅' },
    'Dharwad': { temp: 29.5, hum: 52, rain: 10, wind: 13.1, condEn: 'Partly Cloudy', condKn: 'ಭಾಗಶಃ ಮೋಡ', icon: '⛅' },
    'Belagavi': { temp: 27.2, hum: 58, rain: 15, wind: 13.0, condEn: 'Partly Cloudy', condKn: 'ಭಾಗಶಃ ಮೋಡ', icon: '⛅' },
    'Mandya': { temp: 28.6, hum: 56, rain: 10, wind: 10.2, condEn: 'Warm & Sunny', condKn: 'ಬಿಸಿಲು', icon: '☀️' },
    'Mysuru': { temp: 28.0, hum: 60, rain: 15, wind: 11.0, condEn: 'Partly Cloudy', condKn: 'ಭಾಗಶಃ ಮೋಡ', icon: '⛅' },
    'Shivamogga': { temp: 27.0, hum: 68, rain: 25, wind: 11.5, condEn: 'Partly Cloudy', condKn: 'ಭಾಗಶಃ ಮೋಡ', icon: '⛅' },
    'Chikkamagaluru': { temp: 24.2, hum: 72, rain: 25, wind: 12.8, condEn: 'Mild & Misty', condKn: 'ತಂಪಾದ ಹವಾಮಾನ', icon: '🌤️' },
    'Ballari': { temp: 31.4, hum: 44, rain: 5, wind: 14.0, condEn: 'Dry & Sunny', condKn: 'ಒಣ ಬಿಸಿಲು', icon: '☀️' }
  };

  const b = baselines[districtName] || { temp: 27.5, hum: 58, rain: 15, wind: 12.0, condEn: 'Mild Weather', condKn: 'ಸಾಧಾರಣ ಹವಾಮಾನ', icon: '🌤️' };

  const dynamicForecast = [0, 1, 2, 3, 4].map(offset => {
    const dt = new Date();
    dt.setDate(dt.getDate() + offset);
    return {
      dayName: offset === 0 ? 'Today' : dt.toLocaleDateString('en-IN', { weekday: 'short' }),
      date: dt.toLocaleDateString('en-IN', { month: 'short', day: 'numeric' }),
      maxTemp: Math.round(b.temp + 2 + (offset % 2)),
      minTemp: Math.round(b.temp - 7),
      rainChance: offset === 0 ? b.rain : Math.max(5, b.rain - offset * 2),
      icon: offset === 0 ? b.icon : '🌤️'
    };
  });

  return {
    location: `${districtName}, Karnataka`,
    districtName,
    kannadaName: district.kannada,
    zone: district.zone,
    temperature: b.temp,
    apparentTemperature: b.temp + 1.0,
    humidity: b.hum,
    precipitation: 0.0,
    rainChance: b.rain,
    windSpeed: b.wind,
    pressure: 1012,
    conditionText: b.condEn,
    conditionKn: b.condKn,
    icon: b.icon,
    forecast: dynamicForecast,
    isLive: false,
    observationTime: 'Regional Baseline (Offline)'
  };
}

/**
 * Automatically generates crop-specific agro-weather advisories and smart irrigation directives
 * based on the recommended crop, local soil type, and live meteorological conditions.
 */
function getCropAgroAdvice(cropName, soilType, weatherData) {
  // Normalize crop lookup
  let matchedCrop = 'Finger Millet (Ragi)';
  for (const key of Object.keys(CROP_PROFILES)) {
    if (cropName && (key.toLowerCase() === cropName.toLowerCase() || key.toLowerCase().includes(cropName.toLowerCase().split(' ')[0]))) {
      matchedCrop = key;
      break;
    }
  }

  const profile = CROP_PROFILES[matchedCrop] || CROP_PROFILES['Finger Millet (Ragi)'];
  const soil = (soilType || 'red_loamy').toLowerCase();
  const weather = weatherData || getFallbackWeather('Hassan');

  const rainChance = typeof weather.rainChance === 'number' ? weather.rainChance : 30;
  const windSpeed = typeof weather.windSpeed === 'number' ? weather.windSpeed : 12;
  const temp = typeof weather.temperature === 'number' ? weather.temperature : 27;
  const precipitation = typeof weather.precipitation === 'number' ? weather.precipitation : 0;
  const dailyETc = profile.dailyWaterConsumptionMm || 4.5;
  const criticalStage = profile.criticalStages && profile.criticalStages.length > 0 ? profile.criticalStages[0] : 'Vegetative growth';

  // --- 1. Automated Weather & Spraying Advisory ---
  const isHighRainRisk = rainChance >= 40 || precipitation >= 2.0;
  const isWindy = windSpeed > 15;
  const isHeatStress = temp >= 34;

  let sprayBadgeText = 'OPTIMAL SPRAY WINDOW';
  let sprayBadgeKn = 'ಅನುಕೂಲಕರ ಸಿಂಪಡಣೆ ಸಮಯ';
  let sprayStatus = 'favorable'; // 'favorable', 'caution', 'risky'
  let sprayAdviceEn = '';
  let sprayAdviceKn = '';

  if (isHighRainRisk) {
    sprayBadgeText = 'HIGH WASHOFF RISK / HOLD OFF SPRAYS';
    sprayBadgeKn = 'ಮಳೆಯಿಂದಾಗಿ ಸಿಂಪಡಣೆ ಮುಂದೂಡಿ';
    sprayStatus = 'risky';
    sprayAdviceEn = `Precipitation probability is high (${rainChance}%) in ${weather.districtName}. Postpone foliar nutrition, bio-stimulants, and chemical sprays on ${matchedCrop} to prevent wash-off into drainage and avoid fertilizer waste.`;
    sprayAdviceKn = `${weather.districtName} ಭಾಗದಲ್ಲಿ ${rainChance}% ಮಳೆಯಾಗುವ ಮುನ್ಸೂಚನೆ ಇದೆ. ${profile.kannadaName} ಬೆಳೆಗೆ ಕೀಟನಾಶಕ ಅಥವಾ ರಸಗೊಬ್ಬರ ಸಿಂಪಡಿಸುವುದನ್ನು ಮುಂದೂಡಿ; ಮಳೆಗೆ ಔಷಧ ಕೊಚ್ಚಿಹೋಗುತ್ತದೆ.`;
  } else if (isWindy) {
    sprayBadgeText = 'WIND DRIFT CAUTION';
    sprayBadgeKn = 'ಗಾಳಿಯ ವೇಗ ಹೆಚ್ಚು - ಎಚ್ಚರ';
    sprayStatus = 'caution';
    sprayAdviceEn = `Wind velocity (${windSpeed} km/h) is above calm limits. Spray only during early morning hours (6:30 - 8:30 AM) using low-pressure cone nozzles to reduce chemical drift away from ${matchedCrop} canopy.`;
    sprayAdviceKn = `ಗಾಳಿಯ ವೇಗ (${windSpeed} km/h) ಹೆಚ್ಚಿರುವುದರಿಂದ ಮುಂಜಾನೆ ೬:೩೦ ರಿಂದ ೮:೩೦ ರ ಒಳಗೆ ಮಾತ್ರ ಸಿಂಪಡಿಸಿ. ಗಾಳಿಗೆ ಔಷಧ ಪಕ್ಕದ ಜಮೀನಿಗೆ ಹಾರುವುದನ್ನು ತಪ್ಪಿಸಿ.`;
  } else if (isHeatStress) {
    sprayBadgeText = 'AFTERNOON HEAT WARNING';
    sprayBadgeKn = 'ಬಿರುಬಿಸಿಲು - ಬೆಳಿಗ್ಗೆ ಮಾತ್ರ ಸಿಂಪಡಿಸಿ';
    sprayStatus = 'caution';
    sprayAdviceEn = `High daytime heat (${temp}°C) accelerates spray droplet evaporation. Schedule applications strictly during early morning or sunset to prevent scorching on ${matchedCrop} leaves during its critical ${criticalStage} stage.`;
    sprayAdviceKn = `ತಾಪಮಾನ (${temp}°C) ಹೆಚ್ಚಿರುವುದರಿಂದ ಮಧ್ಯಾಹ್ನ ಸಿಂಪಡಿಸಬೇಡಿ. ಎಲೆಗಳು ಬಾಡುವ ಅಥವಾ ಸುಡುವ ಸಾಧ್ಯತೆ ಇರುತ್ತದೆ. ಮುಂಜಾನೆ ಅಥವಾ ಸಂಜೆ ಸಿಂಪಡಿಸಿ.`;
  } else {
    sprayBadgeText = 'OPTIMAL SPRAYING WINDOW';
    sprayBadgeKn = 'ಅತ್ಯುತ್ತಮ ಸಿಂಪಡಣೆ ಸಮಯ';
    sprayStatus = 'favorable';
    sprayAdviceEn = `Clear and calm conditions in ${weather.districtName} (${weather.conditionText}, ${temp}°C, wind ${windSpeed} km/h). Safe and effective window for systemic absorption of micro-nutrients or crop protection sprays for ${matchedCrop}.`;
    sprayAdviceKn = `${weather.districtName} ಭಾಗದಲ್ಲಿ ಹವಾಮಾನ ಶಾಂತವಾಗಿದೆ (${weather.conditionKn}, ${temp}°C). ${profile.kannadaName} ಬೆಳೆಗೆ ಪೋಷಕಾಂಶ ಅಥವಾ ಅಗತ್ಯ ಕೀಟನಾಶಕ ಸಿಂಪಡಿಸಲು ಇದು ಅತ್ಯಂತ ಸೂಕ್ತ ಸಮಯ.`;
  }

  // Weather quick summary for checklist
  const weatherSummaryEn = `Current: ${temp}°C, ${weather.conditionText}, Rain chance: ${rainChance}%, Wind: ${windSpeed} km/h. ${sprayStatus === 'risky' ? 'Hold chemical sprays.' : 'Safe for field operations.'}`;
  const weatherSummaryKn = `ಇಂದಿನ ಹವಾಮಾನ: ${temp}°C, ${weather.conditionKn}, ಮಳೆ: ${rainChance}%, ಗಾಳಿ: ${windSpeed} km/h. ${sprayStatus === 'risky' ? 'ಸಿಂಪಡಣೆ ಬೇಡ.' : 'ಹೊಲದ ಕೆಲಸಕ್ಕೆ ಅನುಕೂಲಕರ.'}`;

  // --- 2. Smart Irrigation Directive ---
  let irrigationDirective = 'APPLY_IRRIGATION';
  let irrigationBadgeEn = 'APPLY IRRIGATION TODAY';
  let irrigationBadgeKn = 'ಇಂದು ನೀರು ಹಾಯಿಸಿ';
  let irrigationStatus = 'irrigate'; // 'delay', 'irrigate'
  let headlineEn = '';
  let headlineKn = '';
  let waterNeedMm = dailyETc;
  let litersPerAcre = 0;
  let pumpRuntimeHours = '';
  let soilNoteEn = '';
  let soilNoteKn = '';
  let practicalActionEn = '';
  let practicalActionKn = '';

  // Soil retention specifics
  if (soil.includes('black')) {
    soilNoteEn = 'Black (Regur) soil holds substantial root-zone moisture for 4-5 days. Highly vulnerable to waterlogging; irrigate sparingly.';
    soilNoteKn = 'ಕಪ್ಪು ಎರೇ ಮಣ್ಣು ತೇವಾಂಶವನ್ನು ದೀರ್ಘಕಾಲ ಹಿಡಿದಿಟ್ಟುಕೊಳ್ಳುತ್ತದೆ; ನೀರು ನಿಂತು ಬೇರು ಕೊಳೆಯದಂತೆ ಹಿತಮಿತವಾಗಿ ನೀರು ಹಾಯಿಸಿ.';
  } else if (soil.includes('red') || soil.includes('loam')) {
    soilNoteEn = 'Red loamy soil drains rapidly with moderate water retention. Frequent light watering is optimal for root zone aeration.';
    soilNoteKn = 'ಕೆಂಪು ಮಣ್ಣು ಬೇಗನೆ ಒಣಗುವುದರಿಂದ ಹಿತಮಿತವಾಗಿ ಆಗಾಗ ನೀರು ಹಾಯಿಸುವುದು ಬೇರುಗಳ ಬೆಳವಣಿಗೆಗೆ ಉತ್ತಮ.';
  } else if (soil.includes('clay')) {
    soilNoteEn = 'Clayey soil has slow infiltration and risks surface crusted puddling. Check soil beneath top 3 cm before pumping.';
    soilNoteKn = 'ಜೇಡಿ ಮಣ್ಣಿನಲ್ಲಿ ನೀರು ನಿಧಾನವಾಗಿ ಇಂಗುತ್ತದೆ; ಮೇಲ್ಪದರದ ತೇವಾಂಶ ಪರೀಕ್ಷಿಸಿ ನಂತರ ನೀರು ಕೊಡಿ.';
  } else {
    soilNoteEn = 'Well-aerated soil profile. Ensure even distribution across planting beds.';
    soilNoteKn = 'ಮಣ್ಣಿನಲ್ಲಿ ಸಮನಾಗಿ ತೇವಾಂಶ ಹರಡುವಂತೆ ಡ್ರಿಪ್ ಅಥವಾ ಕಾಲುವೆ ಮೂಲಕ ನೀರು ಹಾಯಿಸಿ.';
  }

  if (isHighRainRisk) {
    irrigationDirective = 'DELAY_IRRIGATION';
    irrigationBadgeEn = 'DELAY IRRIGATION (RAIN SAFEGUARD)';
    irrigationBadgeKn = 'ನೀರು ಹಾಯಿಸಬೇಡಿ (ಮಳೆ ಮುನ್ಸೂಚನೆ)';
    irrigationStatus = 'delay';
    headlineEn = 'No Irrigation Needed Today (0.0 mm)';
    headlineKn = 'ಇಂದು ನೀರು ಹಾಯಿಸಬೇಕಾಗಿಲ್ಲ (೦.೦ ಮಿ.ಮೀ)';
    waterNeedMm = 0;
    litersPerAcre = 0;
    pumpRuntimeHours = '0 hrs (Power & Water Saved)';
    practicalActionEn = `Hold off pump or drip operation for 24 to 48 hours. Approaching showers in ${weather.districtName} will supply natural root moisture for ${matchedCrop}. Pumping now wastes electricity and risks root asphyxiation / wilt.`;
    practicalActionKn = `${weather.districtName} ವ್ಯಾಪ್ತಿಯಲ್ಲಿ ಮಳೆ ಮುನ್ಸೂಚನೆ ಇರುವುದರಿಂದ ಮುಂದಿನ ೨೪-೪೮ ಗಂಟೆಗಳ ಕಾಲ ನೀರು ಹಾಯಿಸಬೇಡಿ. ನೈಸರ್ಗಿಕ ಮಳೆಯಿಂದಲೇ ${profile.kannadaName} ಬೆಳೆಗೆ ತೇವಾಂಶ ಸಿಗುತ್ತದೆ. ವಿದ್ಯುತ್ ಮತ್ತು ನೀರು ಎರಡೂ ಉಳಿಯುತ್ತದೆ.`;
  } else {
    irrigationDirective = 'APPLY_IRRIGATION';
    irrigationBadgeEn = 'APPLY LIGHT IRRIGATION';
    irrigationBadgeKn = 'ಹಿತಮಿತವಾಗಿ ನೀರು ಹಾಯಿಸಿ';
    irrigationStatus = 'irrigate';

    const appliedMm = Math.round(dailyETc * 10) / 10;
    waterNeedMm = appliedMm;
    litersPerAcre = Math.round(appliedMm * 4046.86);
    const pumpHours = (appliedMm * 0.35).toFixed(1);
    pumpRuntimeHours = `~${pumpHours} hrs (5 HP motor)`;

    headlineEn = `Apply ~${appliedMm} mm Irrigation (~${litersPerAcre.toLocaleString()} Liters/Acre)`;
    headlineKn = `ಸುಮಾರು ${appliedMm} ಮಿ.ಮೀ ನೀರು ಹಾಯಿಸಿ (ಎಕರೆಗೆ ~${litersPerAcre.toLocaleString()} ಲೀಟರ್)`;
    practicalActionEn = `Dry regional weather (${temp}°C, ${rainChance}% rain chance). Provide ${litersPerAcre.toLocaleString()} L/acre to satisfy daily evapotranspiration (${dailyETc} mm/day) during active ${criticalStage}. Best applied via drip in early morning.`;
    practicalActionKn = `ಒಣ ಹವಾಮಾನವಿರುವುದರಿಂದ ${profile.kannadaName} ಬೆಳೆಗೆ ಎಕರೆಗೆ ಸುಮಾರು ${litersPerAcre.toLocaleString()} ಲೀಟರ್ ನೀರು ಹಾಯಿಸಿ. ಮುಂಜಾನೆ ನೀರು ಹಾಯಿಸುವುದರಿಂದ ಆವಿಯಾಗುವಿಕೆ ತಡೆಯಬಹುದು.`;
  }

  // Irrigation quick summary for checklist
  const irrigationSummaryEn = `Directive: ${irrigationStatus === 'delay' ? 'Delay irrigation (Rain forecast: ' + rainChance + '%). Clear field drains.' : 'Apply ~' + litersPerAcre.toLocaleString() + ' L/acre in morning. Pump ~' + pumpRuntimeHours + '.'}`;
  const irrigationSummaryKn = `ನಿರ್ದೇಶನ: ${irrigationStatus === 'delay' ? 'ಮಳೆ ಇರುವುದರಿಂದ ನೀರು ಹಾಯಿಸಬೇಡಿ. ಬಸಿಗಾಲುವೆ ಸರಿಪಡಿಸಿ.' : 'ಮುಂಜಾನೆ ಎಕರೆಗೆ ~' + litersPerAcre.toLocaleString() + ' ಲೀಟರ್ ನೀರು ಹಾಯಿಸಿ.'}`;

  return {
    cropName: matchedCrop,
    cropKannada: profile.kannadaName,
    districtName: weather.districtName,
    location: weather.location,
    soilType,
    criticalStage,
    weather: {
      temperature: temp,
      humidity: weather.humidity,
      rainChance,
      windSpeed,
      conditionText: weather.conditionText,
      conditionKn: weather.conditionKn,
      icon: weather.icon,
      isLive: weather.isLive
    },
    sprayAdvisory: {
      status: sprayStatus,
      badgeText: sprayBadgeText,
      badgeKn: sprayBadgeKn,
      adviceEn: sprayAdviceEn,
      adviceKn: sprayAdviceKn,
      summaryEn: weatherSummaryEn,
      summaryKn: weatherSummaryKn
    },
    irrigationDirective: {
      status: irrigationStatus,
      directive: irrigationDirective,
      badgeEn: irrigationBadgeEn,
      badgeKn: irrigationBadgeKn,
      headlineEn,
      headlineKn,
      waterNeedMm,
      litersPerAcre,
      pumpRuntimeHours,
      soilNoteEn,
      soilNoteKn,
      practicalActionEn,
      practicalActionKn,
      summaryEn: irrigationSummaryEn,
      summaryKn: irrigationSummaryKn
    }
  };
}
