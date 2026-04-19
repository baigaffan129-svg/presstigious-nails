import { initializeApp } from 'firebase/app';
import { getFirestore, collection, doc, setDoc } from 'firebase/firestore';
import firebaseConfig from './firebase-applet-config.json' assert { type: 'json' };

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const products = [
  { id: '1', name: 'Diamond Gloss Press-On Nails', price: 45.99, image: 'https://picsum.photos/seed/nails1/400/400', category: 'Glam', description: 'Luxurious diamond-finished press-on nails', stock: 50 },
  { id: '2', name: 'Lavender Queen Set', price: 39.99, image: 'https://picsum.photos/seed/nails2/400/400', category: 'Pastel', description: 'Soft lavender colored elegant nails', stock: 35 },
  { id: '3', name: 'French Luxe Tips', price: 34.99, image: 'https://picsum.photos/seed/nails3/400/400', category: 'Classic', description: 'Classic French manicure style', stock: 60 },
  { id: '4', name: 'Pink Pearl Glam', price: 42.00, image: 'https://picsum.photos/seed/nails4/400/400', category: 'Glam', description: 'Pearl-finish pink glamorous nails', stock: 40 },
  { id: '5', name: 'Holographic Fantasy', price: 49.99, image: 'https://picsum.photos/seed/nails5/400/400', category: 'Glossy', description: 'Stunning holographic rainbow nails', stock: 25 },
];

async function seed() {
  console.log('💎 Seeding luxury products to Firestore...');
  for (const product of products) {
    await setDoc(doc(db, 'products', product.id), product);
    console.log(`✅ Seeded: ${product.name}`);
  }
  console.log('✨ Seeding complete!');
  process.exit(0);
}

seed().catch(err => {
  console.error('❌ Seeding failed:', err);
  process.exit(1);
});
