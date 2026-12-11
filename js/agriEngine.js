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
  'bangalore': 'Bengaluru',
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
  'byndur': 'Byndoor',
  'kundapur': 'Kundapura',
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

  // Plain "Bengaluru" means the city; leave "Bengaluru Rural", "Bengaluru North" etc. alone
  if (/^bengaluru(\s*,\s*karnataka)?$/i.test(cleanQ)) cleanQ = 'Bengaluru Urban';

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
  },
  'Coconut': {
    kannadaName: 'ತೆಂಗು (Coconut)',
    botanicalName: 'Cocos nucifera',
    category: 'Plantation (ತೋಟಗಾರಿಕಾ ಬೆಳೆ)',
    localKarnatakaRelevance: 'Staple plantation crop of the coast and of the Tumakuru, Hassan and Mandya coconut belt.',
    seasons: ['whole_year'],
    soils: ['sandy', 'alluvial', 'laterite', 'red_loamy', 'loamy'],
    idealNPK: { n: [60, 100], p: [30, 60], k: [100, 180] },
    idealPH: [5.2, 8.0],
    waterRequirement: 'High, well-distributed (1300 - 2000 mm)',
    dailyWaterConsumptionMm: 4.5,
    criticalStages: ['Establishment', 'Flowering', 'Nut development'],
    summary: 'Long-lived palm suited to coastal sandy and laterite soils, and to irrigated red soils inland.',
    simpleInstructionEn: 'Plant seedlings 7.5 m apart at the start of the monsoon. Mulch basins and irrigate in summer.',
    simpleInstructionKn: 'ಮುಂಗಾರಿನ ಆರಂಭದಲ್ಲಿ ೭.೫ ಮೀ ಅಂತರದಲ್ಲಿ ಸಸಿ ನೆಡಿ. ಬೇಸಿಗೆಯಲ್ಲಿ ನೀರು ಕೊಡಿ.'
  },
  'Arecanut': {
    kannadaName: 'ಅಡಿಕೆ (Arecanut)',
    botanicalName: 'Areca catechu',
    category: 'Plantation (ತೋಟಗಾರಿಕಾ ಬೆಳೆ)',
    localKarnatakaRelevance: 'Leading plantation crop of Dakshina Kannada, Udupi, Uttara Kannada, Shivamogga and Chikkamagaluru.',
    seasons: ['whole_year'],
    soils: ['laterite', 'red_loamy', 'alluvial', 'loamy'],
    idealNPK: { n: [80, 140], p: [30, 60], k: [100, 180] },
    idealPH: [5.0, 7.0],
    waterRequirement: 'High, well-distributed (1500 - 3000 mm)',
    dailyWaterConsumptionMm: 4.8,
    criticalStages: ['Establishment', 'Flowering (Dec - Mar)', 'Nut development'],
    summary: 'Humid-climate palm for well-drained laterite and red soils with assured summer irrigation.',
    simpleInstructionEn: 'Plant 2.7 m apart with good drainage and shade. Spray Bordeaux mixture before the monsoon against fruit rot.',
    simpleInstructionKn: '೨.೭ ಮೀ ಅಂತರದಲ್ಲಿ ನೆಡಿ, ಬಸಿಗಾಲುವೆ ಇರಲಿ. ಕೊಳೆರೋಗ ತಡೆಯಲು ಮಳೆಗಾಲಕ್ಕೂ ಮುನ್ನ ಬೋರ್ಡೋ ದ್ರಾವಣ ಸಿಂಪಡಿಸಿ.'
  },
  'Black Pepper': {
    kannadaName: 'ಕಾಳುಮೆಣಸು (Black Pepper)',
    botanicalName: 'Piper nigrum',
    category: 'Spices (ಸಾಂಬಾರ ಬೆಳೆ)',
    localKarnatakaRelevance: 'Grown as a vine in coffee and arecanut gardens of Kodagu, Chikkamagaluru, Hassan Malnad and the coast.',
    seasons: ['whole_year'],
    soils: ['laterite', 'red_loamy', 'loamy'],
    idealNPK: { n: [60, 110], p: [30, 60], k: [100, 160] },
    idealPH: [5.0, 6.5],
    waterRequirement: 'High, well-distributed (1500 - 3000 mm)',
    dailyWaterConsumptionMm: 4.2,
    criticalStages: ['Vine establishment', 'Flowering (monsoon onset)', 'Berry filling'],
    summary: 'Shade-loving spice vine best grown as an intercrop on arecanut, silver oak or coffee shade trees.',
    simpleInstructionEn: 'Plant rooted cuttings beside support trees at monsoon onset. Keep the base drained to prevent quick wilt.',
    simpleInstructionKn: 'ಮುಂಗಾರಿನಲ್ಲಿ ಆಸರೆ ಮರದ ಬಳಿ ಬಳ್ಳಿ ನೆಡಿ. ಸೊರಗು ರೋಗ ತಡೆಯಲು ಬುಡದಲ್ಲಿ ನೀರು ನಿಲ್ಲದಂತೆ ನೋಡಿಕೊಳ್ಳಿ.'
  },
  'Cashew': {
    kannadaName: 'ಗೋಡಂಬಿ (Cashew)',
    botanicalName: 'Anacardium occidentale',
    category: 'Plantation (ತೋಟಗಾರಿಕಾ ಬೆಳೆ)',
    localKarnatakaRelevance: 'Major dryland plantation crop on laterite hillsides of Udupi, Dakshina Kannada and Uttara Kannada.',
    seasons: ['whole_year'],
    soils: ['laterite', 'sandy', 'red_loamy'],
    idealNPK: { n: [50, 100], p: [20, 50], k: [20, 60] },
    idealPH: [5.0, 6.8],
    waterRequirement: 'Moderate (1000 - 2000 mm), mostly rainfed',
    dailyWaterConsumptionMm: 3.2,
    criticalStages: ['Flushing', 'Flowering (Dec - Feb)', 'Nut development'],
    summary: 'Hardy tree crop for laterite slopes and sandy coastal land; needs little irrigation once established.',
    simpleInstructionEn: 'Plant grafts 7.5 m apart in June - July. Protect flowers from tea mosquito bug from December.',
    simpleInstructionKn: 'ಜೂನ್-ಜುಲೈನಲ್ಲಿ ೭.೫ ಮೀ ಅಂತರದಲ್ಲಿ ಕಸಿ ಗಿಡ ನೆಡಿ. ಡಿಸೆಂಬರ್‌ನಿಂದ ಹೂವಿಗೆ ಟೀ ಸೊಳ್ಳೆ ಕೀಟದಿಂದ ರಕ್ಷಣೆ ನೀಡಿ.'
  },
  'Black Gram (Urad)': {
    kannadaName: 'ಉದ್ದು (Black Gram / Urad)',
    botanicalName: 'Vigna mungo',
    category: 'Pulses (ದ್ವಿದಳ ಧಾನ್ಯ)',
    localKarnatakaRelevance: 'Grown after paddy in coastal fields, and as a kharif pulse in Bidar, Kalaburagi and the transition belt.',
    seasons: ['kharif', 'rabi', 'zaid'],
    soils: ['loamy', 'alluvial', 'clayey', 'black_regur'],
    idealNPK: { n: [15, 30], p: [35, 60], k: [15, 40] },
    idealPH: [6.0, 7.5],
    waterRequirement: 'Low (250 - 400 mm)',
    dailyWaterConsumptionMm: 3.0,
    criticalStages: ['Flowering', 'Pod filling'],
    summary: 'Short 70-90 day pulse that fixes nitrogen and uses the moisture left after paddy.',
    simpleInstructionEn: 'Sow 30 cm apart right after paddy harvest while the soil is moist. Avoid standing water.',
    simpleInstructionKn: 'ಭತ್ತದ ಕಟಾವಿನ ನಂತರ ಮಣ್ಣಿನ ತೇವಾಂಶವಿರುವಾಗಲೇ ೩೦ ಸೆಂ.ಮೀ ಅಂತರದಲ್ಲಿ ಬಿತ್ತಿ. ನೀರು ನಿಲ್ಲದಂತೆ ನೋಡಿಕೊಳ್ಳಿ.'
  }
};

/**
 * Which crops are actually grown where.
 *
 * This is a whitelist: a crop that is not listed for a place is never recommended there.
 * 2 = major crop of the area, 1 = also grown. An array adds the seasons it is limited to,
 * e.g. [2, 'rabi', 'zaid']. Zones follow the Karnataka agro-climatic zones.
 */
const ZONE_CROPS = {
  'Coastal Zone': {
    'Paddy (Rice)': [2, 'kharif', 'rabi'], 'Arecanut': 2, 'Coconut': 2, 'Cashew': 2, 'Black Pepper': 1,
    'Black Gram (Urad)': [1, 'rabi', 'zaid'], 'Groundnut (Peanut)': [1, 'rabi', 'zaid']
  },
  'Hill Zone (Coffee Malnad)': {
    'Coffee (Arabica / Robusta)': 2, 'Arecanut': 1, 'Black Pepper': 2, 'Paddy (Rice)': [1, 'kharif']
  },
  'Hill Zone (Arecanut Malnad)': {
    'Arecanut': 2, 'Paddy (Rice)': [2, 'kharif'], 'Black Pepper': 2, 'Coffee (Arabica / Robusta)': 1,
    'Maize (Corn)': [1, 'kharif'], 'Coconut': 1
  },
  'Southern Transition Zone': {
    'Maize (Corn)': 2, 'Finger Millet (Ragi)': 2, 'Paddy (Rice)': [1, 'kharif'], 'Sorghum (Jowar)': 1,
    'Chickpea (Bengal Gram)': 1, 'Black Gram (Urad)': 1, 'Red Gram (Tur / Pigeonpea)': 1, 'Sunflower': 1,
    'Groundnut (Peanut)': 1, 'Sugarcane': 1, 'Coconut': 1, 'Arecanut': 1
  },
  'Southern Dry Zone': {
    'Finger Millet (Ragi)': 2, 'Paddy (Rice)': 1, 'Maize (Corn)': 1, 'Sugarcane': 1, 'Groundnut (Peanut)': 1,
    'Red Gram (Tur / Pigeonpea)': 1, 'Black Gram (Urad)': 1, 'Sorghum (Jowar)': 1, 'Sunflower': 1,
    'Chickpea (Bengal Gram)': 1, 'Coconut': 1
  },
  'Eastern Dry Zone': {
    'Finger Millet (Ragi)': 2, 'Groundnut (Peanut)': 2, 'Maize (Corn)': 1, 'Red Gram (Tur / Pigeonpea)': 1,
    'Paddy (Rice)': [1, 'kharif'], 'Black Gram (Urad)': 1, 'Sunflower': 1, 'Coconut': 1, 'Arecanut': 1
  },
  'Central Dry Zone': {
    'Groundnut (Peanut)': 2, 'Maize (Corn)': 2, 'Finger Millet (Ragi)': 2, 'Sorghum (Jowar)': 1, 'Sunflower': 1,
    'Red Gram (Tur / Pigeonpea)': 1, 'Chickpea (Bengal Gram)': 1, 'Cotton': 1, 'Paddy (Rice)': [1, 'kharif'],
    'Coconut': 1, 'Arecanut': 1
  },
  'Northern Transition Zone': {
    'Maize (Corn)': 2, 'Cotton': 2, 'Sorghum (Jowar)': 2, 'Chickpea (Bengal Gram)': 2, 'Groundnut (Peanut)': 1,
    'Paddy (Rice)': [1, 'kharif'], 'Sugarcane': 1, 'Black Gram (Urad)': 1, 'Sunflower': 1,
    'Red Gram (Tur / Pigeonpea)': 1
  },
  'Northern Dry Zone': {
    'Sorghum (Jowar)': 2, 'Chickpea (Bengal Gram)': 2, 'Sunflower': 2, 'Maize (Corn)': 2, 'Groundnut (Peanut)': 2,
    'Cotton': 1, 'Red Gram (Tur / Pigeonpea)': 1, 'Black Gram (Urad)': 1, 'Sugarcane': 1
  },
  'North Eastern Dry Zone': {
    'Red Gram (Tur / Pigeonpea)': 2, 'Chickpea (Bengal Gram)': 2, 'Sorghum (Jowar)': 2, 'Cotton': 2,
    'Sunflower': 1, 'Groundnut (Peanut)': 1, 'Black Gram (Urad)': 1, 'Paddy (Rice)': 1, 'Sugarcane': 1
  },
  'North Eastern Transition Zone': {
    'Red Gram (Tur / Pigeonpea)': 2, 'Chickpea (Bengal Gram)': 2, 'Black Gram (Urad)': 2, 'Sorghum (Jowar)': 2,
    'Cotton': 1, 'Sunflower': 1, 'Sugarcane': 1, 'Maize (Corn)': 1
  }
};

const DISTRICT_CROP_ZONE = {
  'Udupi': 'Coastal Zone', 'Dakshina Kannada': 'Coastal Zone', 'Uttara Kannada': 'Coastal Zone',
  'Kodagu': 'Hill Zone (Coffee Malnad)', 'Chikkamagaluru': 'Hill Zone (Coffee Malnad)',
  'Hassan': 'Southern Transition Zone', 'Shivamogga': 'Southern Transition Zone',
  'Mandya': 'Southern Dry Zone', 'Mysuru': 'Southern Dry Zone', 'Chamarajanagar': 'Southern Dry Zone',
  'Tumakuru': 'Eastern Dry Zone', 'Kolar': 'Eastern Dry Zone', 'Chikkaballapur': 'Eastern Dry Zone',
  'Bengaluru Rural': 'Eastern Dry Zone', 'Bengaluru Urban': 'Eastern Dry Zone', 'Ramanagara': 'Eastern Dry Zone',
  'Chitradurga': 'Central Dry Zone', 'Davangere': 'Central Dry Zone',
  'Dharwad': 'Northern Transition Zone', 'Belagavi': 'Northern Transition Zone', 'Haveri': 'Northern Transition Zone',
  'Vijayapura': 'Northern Dry Zone', 'Bagalkot': 'Northern Dry Zone', 'Gadag': 'Northern Dry Zone',
  'Koppal': 'Northern Dry Zone', 'Ballari': 'Northern Dry Zone', 'Vijayanagara': 'Northern Dry Zone',
  'Kalaburagi': 'North Eastern Dry Zone', 'Yadgir': 'North Eastern Dry Zone', 'Raichur': 'North Eastern Dry Zone',
  'Bidar': 'North Eastern Transition Zone'
};

// Taluks whose zone differs from the rest of their district
const TALUK_CROP_ZONE = {
  'Sakleshpur': 'Hill Zone (Coffee Malnad)', 'Alur': 'Hill Zone (Coffee Malnad)', 'Belur': 'Hill Zone (Coffee Malnad)',
  'Arsikere': 'Central Dry Zone',
  'Kadur': 'Central Dry Zone', 'Ajjampura': 'Central Dry Zone', 'Tarikere': 'Southern Transition Zone',
  'Sagar': 'Hill Zone (Arecanut Malnad)', 'Soraba': 'Hill Zone (Arecanut Malnad)',
  'Thirthahalli': 'Hill Zone (Arecanut Malnad)', 'Hosanagara': 'Hill Zone (Arecanut Malnad)',
  'Sirsi': 'Hill Zone (Arecanut Malnad)', 'Haliyal': 'Northern Transition Zone',
  'Hunsur': 'Southern Transition Zone', 'Piriyapatna': 'Southern Transition Zone', 'H.D. Kote': 'Southern Transition Zone',
  'Sira': 'Central Dry Zone', 'Pavagada': 'Central Dry Zone', 'Madhugiri': 'Central Dry Zone',
  'Tiptur': 'Central Dry Zone', 'Chikkanayakanahalli': 'Central Dry Zone',
  'Navalgund': 'Northern Dry Zone', 'Annigeri': 'Northern Dry Zone',
  'Athani': 'Northern Dry Zone', 'Gokak': 'Northern Dry Zone', 'Ramdurg': 'Northern Dry Zone',
  'Raybag': 'Northern Dry Zone', 'Saundatti': 'Northern Dry Zone',
  'Aland': 'North Eastern Transition Zone', 'Chincholi': 'North Eastern Transition Zone',
  'Harapanahalli': 'Central Dry Zone', 'Kudligi': 'Central Dry Zone'
};

// Local exceptions, by district or taluk name. 0 removes a crop.
const LOCAL_CROP_TWEAKS = {
  'Mandya': { 'Paddy (Rice)': 2, 'Sugarcane': 2 },
  'Mysuru': { 'Paddy (Rice)': 2, 'Cotton': [1, 'kharif'] },
  'H.D. Kote': { 'Cotton': [2, 'kharif'] },
  'Chamarajanagar': { 'Cotton': [1, 'kharif'] },
  'Davangere': { 'Maize (Corn)': 2, 'Paddy (Rice)': 2 },
  'Jagalur': { 'Paddy (Rice)': 0, 'Arecanut': 0 },
  'Channagiri': { 'Arecanut': 2 },
  'Shivamogga': { 'Paddy (Rice)': 2, 'Arecanut': 2 },
  'Tiptur': { 'Coconut': 2 },
  'Belagavi': { 'Sugarcane': 2 },
  'Bagalkot': { 'Sugarcane': 2 },
  'Raichur': { 'Paddy (Rice)': 2 },
  'Siruguppa': { 'Paddy (Rice)': 2 },
  'Gangavathi': { 'Paddy (Rice)': 2 },
  'Vijayapura': { 'Red Gram (Tur / Pigeonpea)': 2 },
  'Khanapur': { 'Paddy (Rice)': [2, 'kharif'], 'Cashew': 1 },
  'Haliyal': { 'Paddy (Rice)': [2, 'kharif'] },
  'Kolar': { 'Arecanut': 0 },
  'Chikkaballapur': { 'Arecanut': 0, 'Maize (Corn)': 2 },
  'Pavagada': { 'Arecanut': 0, 'Coconut': 0, 'Paddy (Rice)': 0 },
  'Sira': { 'Paddy (Rice)': 0 }
};

// Soils a crop tolerates in addition to its ideal CROP_PROFILES soils
const TOLERATED_SOILS = {
  'Red Gram (Tur / Pigeonpea)': ['clayey', 'sandy', 'laterite'],
  'Finger Millet (Ragi)': ['alluvial'],
  'Paddy (Rice)': ['red_loamy', 'laterite', 'black_regur'],
  'Maize (Corn)': ['clayey', 'laterite'],
  'Cotton': ['red_loamy', 'clayey'],
  'Groundnut (Peanut)': ['alluvial', 'laterite'],
  'Coffee (Arabica / Robusta)': ['loamy', 'alluvial'],
  'Chickpea (Bengal Gram)': ['clayey', 'red_loamy', 'alluvial'],
  'Sorghum (Jowar)': ['clayey', 'alluvial', 'sandy', 'laterite'],
  'Sugarcane': ['red_loamy'],
  'Sunflower': ['red_loamy', 'clayey'],
  'Coconut': ['clayey', 'black_regur'],
  'Arecanut': ['clayey'],
  'Black Pepper': ['alluvial', 'clayey'],
  'Cashew': ['loamy'],
  'Black Gram (Urad)': ['red_loamy', 'sandy', 'laterite']
};

// The most common soil of each zone, used as the starting choice on the irrigation page
const ZONE_TYPICAL_SOIL = {
  'Coastal Zone': 'laterite', 'Hill Zone (Coffee Malnad)': 'laterite', 'Hill Zone (Arecanut Malnad)': 'laterite',
  'Northern Transition Zone': 'black_regur', 'Northern Dry Zone': 'black_regur',
  'North Eastern Dry Zone': 'black_regur', 'North Eastern Transition Zone': 'black_regur'
};

/** Typical soil at a location, or null when the location is not a known Karnataka place. */
function getTypicalSoil(location) {
  const locInfo = resolveKarnatakaLocation(location);
  return locInfo.matched ? ZONE_TYPICAL_SOIL[getLocalCrops(locInfo).zone] || 'red_loamy' : null;
}

/** Crops grown at a resolved location: { crop: { level, seasons } } */
function getLocalCrops(locInfo) {
  const talukZone = TALUK_CROP_ZONE[locInfo.taluk];
  const zone = talukZone || DISTRICT_CROP_ZONE[locInfo.district] || 'Southern Transition Zone';
  const merged = {
    ...ZONE_CROPS[zone],
    // District exceptions describe the district's main zone, so skip them for taluks in another zone
    ...(talukZone ? {} : LOCAL_CROP_TWEAKS[locInfo.district]),
    ...LOCAL_CROP_TWEAKS[locInfo.taluk]
  };
  const crops = {};
  for (const [crop, entry] of Object.entries(merged)) {
    const [level, ...seasons] = [].concat(entry);
    if (level > 0) crops[crop] = { level, seasons: seasons.length ? seasons : CROP_PROFILES[crop].seasons };
  }
  return { zone, crops };
}

/**
 * Evaluates inputs and returns scored crop recommendations.
 * Only crops grown in the selected place, season and soil are scored.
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
  const place = locInfo.taluk && locInfo.taluk !== dist ? `${locInfo.taluk}, ${dist}` : dist;
  const { zone, crops: localCrops } = getLocalCrops(locInfo);
  const soilLabel = soilType.replace(/_/g, ' ');
  const given = v => v != null && !isNaN(Number(v)) && Number(v) > 0;

  const scoreCrops = (ignoreSoil, ignoreSeason) => Object.entries(localCrops).map(([crop, local]) => {
    const profile = CROP_PROFILES[crop];
    const matchReasons = [];
    const perennial = local.seasons.includes('whole_year');
    const seasonOk = perennial || local.seasons.includes(season);
    const idealSoil = profile.soils.includes(soilType);
    const soilOk = idealSoil || (TOLERATED_SOILS[crop] || []).includes(soilType);
    if ((!seasonOk && !ignoreSeason) || (!soilOk && !ignoreSoil)) return null;

    let points = 0;
    let possible = 90;

    // 1. Local importance (40)
    points += local.level === 2 ? 40 : 25;
    matchReasons.push(`${local.level === 2 ? 'Major' : 'Established'} crop of ${place} (${zone})`);

    // 2. Soil (30)
    points += idealSoil ? 30 : soilOk ? 15 : 0;
    if (idealSoil) matchReasons.push(`Grows well in ${soilLabel} soil`);
    else if (soilOk) matchReasons.push(`Can be grown in ${soilLabel} soil with good management`);

    // 3. Season (20). Farmers wanting a plantation choose "Perennial", so a perennial scores 0 here for a single season
    if (local.seasons.includes(season)) points += 20;
    if (perennial) matchReasons.push('Perennial crop: a long-term plantation, not a single-season harvest');
    else if (seasonOk) matchReasons.push(`Suited to the ${season.toUpperCase()} season`);

    // 4. Soil test values, only when the farmer supplied them (up to 8 each for N, P, K and pH)
    const testValues = [
      ['Nitrogen', nitrogen, profile.idealNPK.n, 60],
      ['Phosphorus', phosphorus, profile.idealNPK.p, 40],
      ['Potassium', potassium, profile.idealNPK.k, 60],
      ['pH', ph, profile.idealPH, 1.5]
    ];
    for (const [name, value, [min, max], tolerance] of testValues) {
      if (!given(value)) continue;
      const v = Number(value);
      const gap = v < min ? min - v : v > max ? v - max : 0;
      possible += 8;
      points += Math.max(0, 8 * (1 - gap / tolerance));
      if (gap === 0) matchReasons.push(`${name} (${v}) is within the ideal range ${min}-${max}`);
    }

    return { crop, profile, score: Math.min(98, Math.round((points / possible) * 100)), matchReasons };
  }).filter(Boolean);

  // Relax soil first, then season. Never relax location.
  let note = null;
  let scores = scoreCrops(false, false);
  if (!scores.length) {
    scores = scoreCrops(true, false);
    note = `${soilLabel} soil is unusual for crops grown in ${place}. Please confirm your soil type.`;
  }
  if (!scores.length) {
    scores = scoreCrops(true, true);
    note = `Few crops are sown in ${place} in this season. Showing the main local crops instead.`;
  }

  scores.sort((a, b) => b.score - a.score);
  const topMatch = scores[0];

  return {
    crop: topMatch.crop,
    profile: topMatch.profile,
    score: topMatch.score,
    zone,
    suitableCrops: scores.map(s => s.crop),
    explanation: [
      ...(note ? [note] : []),
      `'${topMatch.crop}' is the best match (${topMatch.score}/100) for ${soilLabel} soil in ${place}, ${season.toUpperCase()} season.`,
      ...topMatch.matchReasons,
      `Agronomic summary: ${topMatch.profile.summary}`
    ],
    suitableAlternatives: scores.slice(1, 4).map(s => s.crop),
    topCandidates: scores.map(s => ({ crop: s.crop, kannadaName: s.profile.kannadaName, score: s.score })),
    evaluatedAt: new Date().toISOString()
  };
}

function decodeWeatherCode(code, isDay = true) {
  if (code === 0) return { textEn: 'Clear Skies', textKn: 'ನಿರ್ಮಲ ಆಕಾಶ', icon: isDay ? '☀️' : '🌙' };
  if (code === 1 || code === 2) return { textEn: 'Partly Cloudy', textKn: 'ಭಾಗಶಃ ಮೋಡ', icon: isDay ? '⛅' : '☁️' };
  if (code === 3) return { textEn: 'Overcast', textKn: 'ಮೋಡ ಕವಿದ ವಾತಾವರಣ', icon: '☁️' };
  if (code >= 45 && code <= 48) return { textEn: 'Foggy / Mist', textKn: 'ದಟ್ಟ ಮಂಜು', icon: '🌫️' };
  if (code >= 51 && code <= 57) return { textEn: 'Light Drizzle', textKn: 'ತುಂತುರು ಮಳೆ', icon: '🌦️' };
  if (code === 65 || code === 67) return { textEn: 'Heavy Rain', textKn: 'ಭಾರಿ ಮಳೆ', icon: '🌧️' };
  if (code >= 61 && code <= 66) return { textEn: 'Rain', textKn: 'ಮಳೆ', icon: '🌧️' };
  if (code >= 80 && code <= 82) return { textEn: 'Rain Showers', textKn: 'ಚದುರಿದ ಮಳೆ', icon: '🌧️' };
  if (code >= 95) return { textEn: 'Thunderstorm', textKn: 'ಗುಡುಗು ಸಹಿತ ಮಳೆ', icon: '⛈️' };
  return { textEn: 'Mild Weather', textKn: 'ಸಾಧಾರಣ ಹವಾಮಾನ', icon: '🌤️' };
}

function formatWeatherTimestamp(isoStr) {
  const dt = new Date(isoStr);
  if (Number.isNaN(dt.getTime())) return String(isoStr || '');
  return dt.toLocaleString('en-IN', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit', hour12: true });
}

const WEATHER_HISTORY_DAYS = 30; // past days fetched for the irrigation water balance
const WEATHER_CACHE_MAX_AGE_MS = 3 * 60 * 60 * 1000;

/** GET JSON with a timeout and one retry. Never served from the browser cache. */
async function fetchJsonFresh(url) {
  let lastError;
  for (let attempt = 0; attempt < 2; attempt++) {
    if (attempt > 0) await new Promise(resolve => setTimeout(resolve, 800));
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 10000);
    try {
      const response = await fetch(url, { cache: 'no-store', signal: controller.signal });
      if (!response.ok) throw new Error(`Weather service returned status ${response.status}`);
      return await response.json();
    } catch (error) {
      lastError = error;
    } finally {
      clearTimeout(timeoutId);
    }
  }
  throw lastError;
}

function weatherUnavailableError(cause) {
  console.warn('Live weather unavailable:', cause);
  const error = new Error('Live weather is unavailable right now. Check your internet connection and try again.');
  error.code = 'WEATHER_UNAVAILABLE';
  return error;
}

/** Resolves user input to one real place, or throws. It never substitutes another town. */
async function resolveWeatherPlace(locationInput) {
  if (locationInput && typeof locationInput === 'object') {
    return {
      lat: locationInput.lat,
      lon: locationInput.lon,
      displayName: locationInput.label || 'Your GPS Farm Location',
      districtName: locationInput.label || 'GPS Location',
      talukName: null,
      kannadaName: 'ನಿಮ್ಮ ಸ್ಥಳ',
      zone: 'Live GPS Coordinates'
    };
  }

  const query = String(locationInput || 'Hassan').trim();
  const loc = resolveKarnatakaLocation(query);
  if (loc.matched) {
    const showTaluk = loc.isTaluk && loc.taluk.toLowerCase() !== loc.district.toLowerCase();
    return {
      lat: loc.lat,
      lon: loc.lon,
      displayName: showTaluk ? `${loc.taluk}, ${loc.district}, Karnataka` : `${loc.district}, Karnataka`,
      districtName: loc.district,
      talukName: showTaluk ? loc.taluk : null,
      kannadaName: showTaluk ? loc.talukKn : loc.districtKn,
      zone: loc.zone
    };
  }

  // The geocoder matches bare place names only, so drop any ", Karnataka" suffix
  const name = query.split(',')[0].trim();
  let geo;
  try {
    geo = await fetchJsonFresh(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(name)}&count=10&language=en&format=json&countryCode=IN`);
  } catch (error) {
    throw weatherUnavailableError(error);
  }
  const results = (geo.results || []).filter(r => r.country_code === 'IN');
  const best = results.find(r => r.admin1 === 'Karnataka') || results[0];
  if (!best) {
    const error = new Error(`Could not find "${query}". Check the spelling, or pick a district and taluk.`);
    error.code = 'LOCATION_NOT_FOUND';
    throw error;
  }
  return {
    lat: best.latitude,
    lon: best.longitude,
    displayName: [best.name, best.admin1].filter(Boolean).join(', '),
    districtName: best.name,
    talukName: null,
    kannadaName: best.admin2 || best.admin1 || 'India',
    zone: best.admin1 ? `${best.admin1} Region` : 'India'
  };
}

/**
 * Live weather for a place. Throws when the place is unknown or weather is unavailable:
 * callers must show that, because invented numbers mislead farmers.
 */
async function fetchDistrictWeather(locationInput) {
  const place = await resolveWeatherPlace(locationInput);
  const cacheKey = `km_weather_${place.lat.toFixed(3)}_${place.lon.toFixed(3)}`;

  const params = new URLSearchParams({
    latitude: String(place.lat),
    longitude: String(place.lon),
    current: 'temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m,pressure_msl,is_day',
    daily: 'weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,precipitation_sum,et0_fao_evapotranspiration',
    timezone: 'Asia/Kolkata',
    past_days: String(WEATHER_HISTORY_DAYS),
    forecast_days: '7'
  });

  let data;
  let isCached = false;
  try {
    data = await fetchJsonFresh(`https://api.open-meteo.com/v1/forecast?${params.toString()}`);
    if (!data.current || !data.daily || !Array.isArray(data.daily.time)) throw new Error('Weather service returned incomplete data');
    try { localStorage.setItem(cacheKey, JSON.stringify({ savedAt: Date.now(), data })); } catch (e) { /* storage full or blocked */ }
  } catch (error) {
    // Fall back only to a recent real reading for this same place
    let cached = null;
    try { cached = JSON.parse(localStorage.getItem(cacheKey)); } catch (e) { /* none */ }
    if (!cached || Date.now() - cached.savedAt > WEATHER_CACHE_MAX_AGE_MS) throw weatherUnavailableError(error);
    data = cached.data;
    isCached = true;
  }

  const { current, daily } = data;
  const days = daily.time.map((date, i) => ({
    date,
    maxTemp: daily.temperature_2m_max[i],
    minTemp: daily.temperature_2m_min[i],
    rainChance: daily.precipitation_probability_max[i] ?? 0,
    rainMm: daily.precipitation_sum[i] ?? 0,
    et0: daily.et0_fao_evapotranspiration ? daily.et0_fao_evapotranspiration[i] : null,
    weatherCode: daily.weather_code[i] ?? 0
  }));
  const todayIndex = Math.max(0, daily.time.indexOf(current.time.slice(0, 10)));
  const upcoming = days.slice(todayIndex);
  const condition = decodeWeatherCode(current.weather_code, current.is_day !== 0);
  const readingTime = formatWeatherTimestamp(current.time);

  return {
    ...place,
    location: place.displayName,
    temperature: current.temperature_2m,
    apparentTemperature: current.apparent_temperature,
    humidity: current.relative_humidity_2m,
    precipitation: current.precipitation ?? 0,
    rainChance: upcoming[0].rainChance,
    windSpeed: current.wind_speed_10m,
    pressure: Math.round(current.pressure_msl),
    conditionText: condition.textEn,
    conditionKn: condition.textKn,
    icon: condition.icon,
    pastDays: days.slice(0, todayIndex),
    upcomingDays: upcoming,
    forecast: upcoming.slice(0, 5).map((day, i) => {
      const date = new Date(`${day.date}T00:00:00`);
      return {
        ...day,
        dayName: i === 0 ? 'Today' : date.toLocaleDateString('en-IN', { weekday: 'short' }),
        date: date.toLocaleDateString('en-IN', { month: 'short', day: 'numeric' }),
        icon: decodeWeatherCode(day.weatherCode).icon
      };
    }),
    isLive: !isCached,
    observationTime: isCached ? `${readingTime} (last saved reading)` : readingTime
  };
}

// FAO-56 style parameters: kc = mid-season crop coefficient, root = root depth (m),
// p = share of available soil water the crop can use before it is stressed.
const CROP_WATER = {
  'Finger Millet (Ragi)': { kc: 1.0, root: 0.8, p: 0.55 },
  'Red Gram (Tur / Pigeonpea)': { kc: 1.05, root: 1.0, p: 0.5 },
  'Paddy (Rice)': { kc: 1.2, root: 0.5, p: 0.2 },
  'Maize (Corn)': { kc: 1.2, root: 0.9, p: 0.55 },
  'Cotton': { kc: 1.15, root: 1.0, p: 0.65 },
  'Groundnut (Peanut)': { kc: 1.15, root: 0.6, p: 0.5 },
  'Coffee (Arabica / Robusta)': { kc: 0.95, root: 0.9, p: 0.4 },
  'Chickpea (Bengal Gram)': { kc: 1.0, root: 0.7, p: 0.5 },
  'Sorghum (Jowar)': { kc: 1.05, root: 1.0, p: 0.55 },
  'Sugarcane': { kc: 1.25, root: 1.0, p: 0.5 },
  'Sunflower': { kc: 1.1, root: 0.9, p: 0.45 },
  'Coconut': { kc: 0.95, root: 1.0, p: 0.5 },
  'Arecanut': { kc: 1.0, root: 0.8, p: 0.4 },
  'Black Pepper': { kc: 1.0, root: 0.7, p: 0.4 },
  'Cashew': { kc: 0.75, root: 1.2, p: 0.6 },
  'Black Gram (Urad)': { kc: 1.0, root: 0.6, p: 0.45 }
};

// Plant-available water, mm per metre of soil depth
const SOIL_WATER_MM_PER_M = { sandy: 70, laterite: 100, red_loamy: 120, loamy: 150, alluvial: 160, clayey: 170, black_regur: 190 };

const DEFAULT_DAYS_SINCE_IRRIGATION = 7;

/**
 * Root-zone water balance for one place, crop and soil. Assumes the field was full at the
 * last irrigation, then subtracts each day's crop water use and adds that day's rain.
 */
function computeWaterBalance(cropName, soilType, weather, daysSinceIrrigation) {
  const water = CROP_WATER[cropName];
  const capacity = (SOIL_WATER_MM_PER_M[soilType] || 120) * water.root;
  const trigger = capacity * water.p;
  const round1 = n => Math.round(n * 10) / 10;

  const history = daysSinceIrrigation > 0 ? weather.pastDays.slice(-daysSinceIrrigation) : [];
  let depletion = 0;
  let pastRain = 0;
  for (const day of history) {
    pastRain += day.rainMm;
    depletion = Math.min(capacity, Math.max(0, depletion + (day.et0 ?? 4) * water.kc - day.rainMm * 0.8));
  }

  const etcToday = (weather.upcomingDays[0].et0 ?? 4) * water.kc;
  const next2 = weather.upcomingDays.slice(0, 2);
  const expectedRain = next2.reduce((sum, d) => sum + (d.rainChance >= 40 ? d.rainMm * 0.8 : 0), 0);

  let status;
  if (expectedRain >= 5 && (depletion < trigger || expectedRain >= depletion * 0.5)) status = 'delay';
  else if (depletion >= trigger) status = 'irrigate';
  else status = 'none';

  return {
    status,
    etcToday: round1(etcToday),
    depletion: round1(depletion),
    trigger: round1(trigger),
    pastRain: round1(pastRain),
    expectedRain: round1(expectedRain),
    rainChance48h: Math.max(...next2.map(d => d.rainChance)),
    daysCounted: history.length,
    needMm: status === 'irrigate' ? round1(Math.max(0, depletion - expectedRain)) : 0,
    daysUntilNext: status === 'none' ? Math.max(1, Math.ceil((trigger - depletion) / etcToday)) : 0
  };
}

/**
 * Automatically generates crop-specific agro-weather advisories and smart irrigation directives
 * based on the recommended crop, local soil type, and live meteorological conditions.
 */
function getCropAgroAdvice(cropName, soilType, weatherData, daysSinceIrrigation = DEFAULT_DAYS_SINCE_IRRIGATION) {
  // Normalize crop lookup
  let matchedCrop = 'Finger Millet (Ragi)';
  for (const key of CROP_PROFILES[cropName] ? [cropName] : Object.keys(CROP_PROFILES)) {
    if (cropName && (key.toLowerCase() === cropName.toLowerCase() || key.toLowerCase().includes(cropName.toLowerCase().split(' ')[0]))) {
      matchedCrop = key;
      break;
    }
  }

  const profile = CROP_PROFILES[matchedCrop] || CROP_PROFILES['Finger Millet (Ragi)'];
  const soil = (soilType || 'red_loamy').toLowerCase();
  const weather = weatherData;

  const rainChance = typeof weather.rainChance === 'number' ? weather.rainChance : 30;
  const windSpeed = typeof weather.windSpeed === 'number' ? weather.windSpeed : 12;
  const temp = typeof weather.temperature === 'number' ? weather.temperature : 27;
  const precipitation = typeof weather.precipitation === 'number' ? weather.precipitation : 0;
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
  let soilNoteEn = '';
  let soilNoteKn = '';
  // Soil retention specifics
  if (soil.includes('black')) {
    soilNoteEn = 'Black (Regur) soil holds substantial root-zone moisture for 4-5 days. Highly vulnerable to waterlogging; irrigate sparingly.';
    soilNoteKn = 'ಕಪ್ಪು ಎರೇ ಮಣ್ಣು ತೇವಾಂಶವನ್ನು ದೀರ್ಘಕಾಲ ಹಿಡಿದಿಟ್ಟುಕೊಳ್ಳುತ್ತದೆ; ನೀರು ನಿಂತು ಬೇರು ಕೊಳೆಯದಂತೆ ಹಿತಮಿತವಾಗಿ ನೀರು ಹಾಯಿಸಿ.';
  } else if (soil === 'sandy') {
    soilNoteEn = 'Sandy soil drains very fast and stores little water. Give small, frequent irrigations.';
    soilNoteKn = 'ಮರಳು ಮಣ್ಣು ನೀರನ್ನು ಹಿಡಿದಿಡುವುದಿಲ್ಲ; ಸ್ವಲ್ಪ ಸ್ವಲ್ಪವಾಗಿ ಆಗಾಗ ನೀರು ಕೊಡಿ.';
  } else if (soil === 'laterite') {
    soilNoteEn = 'Laterite soil drains quickly, especially on slopes. Mulch the base to hold moisture.';
    soilNoteKn = 'ಜಂಬಿಟ್ಟಿಗೆ ಮಣ್ಣಿನಲ್ಲಿ ನೀರು ಬೇಗ ಬಸಿದು ಹೋಗುತ್ತದೆ; ಬುಡಕ್ಕೆ ಹೊದಿಕೆ (ಮಲ್ಚಿಂಗ್) ಹಾಕಿ.';
  } else if (soil === 'red_loamy') {
    soilNoteEn = 'Red loamy soil drains rapidly with moderate water retention. Frequent light watering is optimal for root zone aeration.';
    soilNoteKn = 'ಕೆಂಪು ಮಣ್ಣು ಬೇಗನೆ ಒಣಗುವುದರಿಂದ ಹಿತಮಿತವಾಗಿ ಆಗಾಗ ನೀರು ಹಾಯಿಸುವುದು ಬೇರುಗಳ ಬೆಳವಣಿಗೆಗೆ ಉತ್ತಮ.';
  } else if (soil.includes('clay')) {
    soilNoteEn = 'Clayey soil has slow infiltration and risks surface crusted puddling. Check soil beneath top 3 cm before pumping.';
    soilNoteKn = 'ಜೇಡಿ ಮಣ್ಣಿನಲ್ಲಿ ನೀರು ನಿಧಾನವಾಗಿ ಇಂಗುತ್ತದೆ; ಮೇಲ್ಪದರದ ತೇವಾಂಶ ಪರೀಕ್ಷಿಸಿ ನಂತರ ನೀರು ಕೊಡಿ.';
  } else {
    soilNoteEn = 'Well-aerated soil profile. Ensure even distribution across planting beds.';
    soilNoteKn = 'ಮಣ್ಣಿನಲ್ಲಿ ಸಮನಾಗಿ ತೇವಾಂಶ ಹರಡುವಂತೆ ಡ್ರಿಪ್ ಅಥವಾ ಕಾಲುವೆ ಮೂಲಕ ನೀರು ಹಾಯಿಸಿ.';
  }

  const balance = computeWaterBalance(matchedCrop, soil, weather, daysSinceIrrigation);
  const irrigationStatus = balance.status; // 'delay' (rain coming), 'none' (soil still moist), 'irrigate'
  const waterNeedMm = balance.needMm;
  const litersPerAcre = Math.round(waterNeedMm * 4046.86);
  const litersText = litersPerAcre.toLocaleString('en-IN');
  const sinceText = `Over the last ${balance.daysCounted} days there was ${balance.pastRain} mm of rain, and the root zone is now about ${balance.depletion} mm short of full.`;
  let irrigationDirective, irrigationBadgeEn, irrigationBadgeKn, headlineEn, headlineKn;
  let pumpRuntimeHours, practicalActionEn, practicalActionKn, irrigationSummaryEn, irrigationSummaryKn;

  if (irrigationStatus === 'delay') {
    irrigationDirective = 'DELAY_IRRIGATION';
    irrigationBadgeEn = 'DELAY IRRIGATION (RAIN EXPECTED)';
    irrigationBadgeKn = 'ನೀರು ಹಾಯಿಸಬೇಡಿ (ಮಳೆ ಮುನ್ಸೂಚನೆ)';
    headlineEn = `Wait for Rain: about ${balance.expectedRain} mm expected in 48 hours`;
    headlineKn = `ಮಳೆಗಾಗಿ ಕಾಯಿರಿ: ೪೮ ಗಂಟೆಗಳಲ್ಲಿ ಸುಮಾರು ${balance.expectedRain} ಮಿ.ಮೀ ಮಳೆ ನಿರೀಕ್ಷೆ`;
    pumpRuntimeHours = '0 hrs';
    practicalActionEn = `Hold off pumping for 48 hours in ${weather.districtName}. ${sinceText} Use the expected ${balance.expectedRain} mm of rain first. Keep field drains clear.`;
    practicalActionKn = `${weather.districtName} ಭಾಗದಲ್ಲಿ ಮಳೆ ನಿರೀಕ್ಷೆ ಇರುವುದರಿಂದ ೪೮ ಗಂಟೆ ನೀರು ಹಾಯಿಸಬೇಡಿ. ಬಸಿಗಾಲುವೆ ಸ್ವಚ್ಛವಾಗಿಡಿ.`;
    irrigationSummaryEn = `Delay irrigation: about ${balance.expectedRain} mm of rain expected in 48 hours. Clear field drains.`;
    irrigationSummaryKn = 'ಮಳೆ ನಿರೀಕ್ಷೆ ಇರುವುದರಿಂದ ನೀರು ಹಾಯಿಸಬೇಡಿ. ಬಸಿಗಾಲುವೆ ಸ್ವಚ್ಛಗೊಳಿಸಿ.';
  } else if (irrigationStatus === 'none') {
    const days = balance.daysUntilNext;
    const when = days === 1 ? 'tomorrow' : `in about ${days} days`;
    irrigationDirective = 'NO_IRRIGATION_YET';
    irrigationBadgeEn = 'NO IRRIGATION NEEDED YET';
    irrigationBadgeKn = 'ಸದ್ಯಕ್ಕೆ ನೀರು ಬೇಕಾಗಿಲ್ಲ';
    headlineEn = `Soil Still Has Enough Water: irrigate ${when}`;
    headlineKn = `ಮಣ್ಣಿನಲ್ಲಿ ಸಾಕಷ್ಟು ತೇವಾಂಶವಿದೆ: ಸುಮಾರು ${days} ದಿನಗಳ ನಂತರ ನೀರು ಹಾಯಿಸಿ`;
    pumpRuntimeHours = '0 hrs';
    practicalActionEn = `${matchedCrop} in ${weather.districtName} uses about ${balance.etcToday} mm of water a day now. ${sinceText} Irrigate when that reaches ${balance.trigger} mm, ${when}.`;
    practicalActionKn = `${weather.districtName} ಭಾಗದಲ್ಲಿ ${profile.kannadaName} ಬೆಳೆಗೆ ದಿನಕ್ಕೆ ಸುಮಾರು ${balance.etcToday} ಮಿ.ಮೀ ನೀರು ಬೇಕು. ಸುಮಾರು ${days} ದಿನಗಳ ನಂತರ ನೀರು ಹಾಯಿಸಿ.`;
    irrigationSummaryEn = `No irrigation needed yet. Next watering ${when}.`;
    irrigationSummaryKn = `ಸದ್ಯಕ್ಕೆ ನೀರು ಬೇಕಾಗಿಲ್ಲ. ಸುಮಾರು ${days} ದಿನಗಳ ನಂತರ ನೀರು ಹಾಯಿಸಿ.`;
  } else {
    irrigationDirective = 'APPLY_IRRIGATION';
    irrigationBadgeEn = 'IRRIGATE NOW';
    irrigationBadgeKn = 'ಈಗ ನೀರು ಹಾಯಿಸಿ';
    headlineEn = `Apply ${waterNeedMm} mm (about ${litersText} Liters/Acre)`;
    headlineKn = `${waterNeedMm} ಮಿ.ಮೀ ನೀರು ಹಾಯಿಸಿ (ಎಕರೆಗೆ ಸುಮಾರು ${litersText} ಲೀಟರ್)`;
    pumpRuntimeHours = `~${(waterNeedMm * 0.35).toFixed(1)} hrs/acre (5 HP)`;
    practicalActionEn = `${sinceText} That is past the safe limit of ${balance.trigger} mm for ${matchedCrop} in this soil. Apply about ${litersText} L/acre in ${weather.districtName}, early morning or evening.`;
    practicalActionKn = `${weather.districtName} ಭಾಗದಲ್ಲಿ ${profile.kannadaName} ಬೆಳೆಗೆ ಎಕರೆಗೆ ಸುಮಾರು ${litersText} ಲೀಟರ್ ನೀರನ್ನು ಬೆಳಿಗ್ಗೆ ಅಥವಾ ಸಂಜೆ ಹಾಯಿಸಿ.`;
    irrigationSummaryEn = `Irrigate now: about ${litersText} L/acre (${waterNeedMm} mm).`;
    irrigationSummaryKn = `ಈಗ ನೀರು ಹಾಯಿಸಿ: ಎಕರೆಗೆ ಸುಮಾರು ${litersText} ಲೀಟರ್ (${waterNeedMm} ಮಿ.ಮೀ).`;
  }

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
      ...balance,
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
