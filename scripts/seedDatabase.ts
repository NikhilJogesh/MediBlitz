import { MongoClient } from 'mongodb';
import { v4 as uuidv4 } from 'uuid';

const MONGODB_URI = 'mongodb://localhost:27017';
const DB_NAME = 'mediblitz';

const firstNames = ['James', 'John', 'Robert', 'Mary', 'Patricia', 'Jennifer', 'Michael', 'David', 'Sarah', 'Elizabeth'];
const lastNames = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez'];
const bloodGroups = ['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'];
const diseases = [
  'Hypertension',
  'Type 2 Diabetes',
  'Heart Disease',
  'Asthma',
  'Arthritis',
  'Obesity',
  'Depression',
  'Anxiety'
];
const riskLevels = ['low', 'medium', 'high'];
const doctors = [
  'Dr. Smith',
  'Dr. Johnson',
  'Dr. Williams',
  'Dr. Brown',
  'Dr. Davis'
];

function generateRandomPatient() {
  const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
  const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];

  return {
    _id: uuidv4(),
    patientId: `P${Math.floor(Math.random() * 10000).toString().padStart(4, '0')}`,
    name: `${firstName} ${lastName}`,
    age: Math.floor(Math.random() * 60) + 20,
    blood_group: bloodGroups[Math.floor(Math.random() * bloodGroups.length)],
    blood_pressure: `${110 + Math.floor(Math.random() * 40)}/${70 + Math.floor(Math.random() * 20)}`,
    cholesterol: Math.floor(Math.random() * 200) + 150,
    doctors_referred: [
      doctors[Math.floor(Math.random() * doctors.length)],
      doctors[Math.floor(Math.random() * doctors.length)]
    ],
    disease_diagnosed: diseases[Math.floor(Math.random() * diseases.length)],
    risk_level: riskLevels[Math.floor(Math.random() * riskLevels.length)]
  };
}

async function seedDatabase() {
  try {
    const client = await MongoClient.connect(MONGODB_URI);
    const db = client.db(DB_NAME);
    const collection = db.collection('patients');

    // Generate 10 random patients
    const patients = Array.from({ length: 10 }, generateRandomPatient);

    // Clear existing data
    await collection.deleteMany({});

    // Insert new patients
    const result = await collection.insertMany(patients);
    console.log(`Successfully inserted ${result.insertedCount} patients`);

    await client.close();
  } catch (error) {
    console.error('Error seeding database:', error);
  }
}

seedDatabase();