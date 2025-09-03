import { NextResponse } from 'next/server';
import { MongoClient } from 'mongodb';

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017';
const DB_NAME = process.env.MONGODB_DB || 'mediblitz';

let client: MongoClient;

async function connectToDatabase() {
  if (!client) {
    client = await MongoClient.connect(MONGODB_URI);
  }
  return client;
}

// Temporary mock data for development
const mockPatients = [
  {
    _id: '1',
    patientId: 'P001',
    name: 'John Doe',
    age: 45,
    bloodGroup: 'O+',
    bloodPressure: '120/80',
    cholesterol: 180,
    doctorReferred: 'Dr. Smith',
    diagnosis: 'Hypertension',
    riskLevel: 'medium',
    createdAt: new Date().toISOString(),
    lastUpdated: new Date().toISOString()
  },
  {
    _id: '2',
    patientId: 'P002',
    name: 'Jane Smith',
    age: 35,
    bloodGroup: 'A+',
    bloodPressure: '118/75',
    cholesterol: 160,
    doctorReferred: 'Dr. Johnson',
    diagnosis: 'None',
    riskLevel: 'low',
    createdAt: new Date().toISOString(),
    lastUpdated: new Date().toISOString()
  },
  {
    _id: '3',
    patientId: 'P003',
    name: 'Robert Wilson',
    age: 62,
    bloodGroup: 'B+',
    bloodPressure: '140/90',
    cholesterol: 240,
    doctorReferred: 'Dr. Brown',
    diagnosis: 'Diabetes Type 2',
    riskLevel: 'high',
    createdAt: new Date().toISOString(),
    lastUpdated: new Date().toISOString()
  }
];

export async function GET() {
  try {
    // In development, if DB is not connected, return mock data
    if (process.env.NODE_ENV === 'development') {
      try {
        const client = await connectToDatabase();
        const db = client.db(DB_NAME);
        const collection = db.collection('patients');
        const patients = await collection.find({}).toArray();
        return NextResponse.json({ patients });
      } catch (dbError) {
        console.log('Using mock data as database is not available');
        return NextResponse.json({ patients: mockPatients });
      }
    }

    // In production, try to connect to the real database
    const client = await connectToDatabase();
    const db = client.db(DB_NAME);
    const collection = db.collection('patients');
    const patients = await collection.find({}).toArray();

    if (!patients) {
      return NextResponse.json(
        { error: 'No patients found' },
        { status: 404 }
      );
    }

    return NextResponse.json({ patients });
  } catch (error) {
    console.error('Database error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch patients from database' },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const client = await connectToDatabase();
    const db = client.db(DB_NAME);
    const collection = db.collection('patients');

    const data = await request.json();
    const result = await collection.insertOne(data);
    await client.close();

    return NextResponse.json({
      success: true,
      patientId: result.insertedId
    });
  } catch (error) {
    console.error('Database error:', error);
    return NextResponse.json(
      { error: 'Failed to add patient' },
      { status: 500 }
    );
  }
}
