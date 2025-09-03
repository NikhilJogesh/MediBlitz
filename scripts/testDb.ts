import { MongoClient } from 'mongodb';

async function testConnection() {
    const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017';
    const dbName = process.env.MONGODB_DB || 'mediblitz';

    console.log('Attempting to connect to MongoDB...');
    console.log(`URI: ${uri}`);
    console.log(`Database: ${dbName}`);

    try {
        const client = await MongoClient.connect(uri);
        console.log('Successfully connected to MongoDB!');

        const db = client.db(dbName);
        const collections = await db.listCollections().toArray();
        console.log('\nAvailable collections:');
        collections.forEach(collection => {
            console.log(`- ${collection.name}`);
        });

        const patientsCollection = db.collection('patients');
        const patientCount = await patientsCollection.countDocuments();
        console.log(`\nNumber of patients in database: ${patientCount}`);

        await client.close();
        console.log('\nDatabase connection closed.');
    } catch (error) {
        console.error('Error connecting to MongoDB:', error);
    }
}

testConnection();
