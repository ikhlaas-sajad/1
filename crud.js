const { MongoClient } = require("mongodb");

const url = "mongodb://localhost:27017";
const client = new MongoClient(url);

async function main() {
    try {
        await client.connect();
        console.log("Connected to MongoDB");

        const db = client.db("CollegeDB");
        const students = db.collection("student");

        // Clear old data
        await students.deleteMany({});

        // Insert data
        await students.insertMany([
            { name: "Rahul", age: 18, Dept: "CSE" },
            { name: "Aman", age: 22, Dept: "CSE" },
            { name: "Priya", age: 25, Dept: "ISE" },
            { name: "Neha", age: 28, Dept: "ECE" },
            { name: "Ravi", age: 45, Dept: "CSE" },
            { name: "Kiran", age: 50, Dept: "ME" }
        ]);

        console.log("\nData Inserted");

        // Display all records
        console.log("\nAll Students");
        console.log(await students.find().toArray());

        // Age > 40
        console.log("\nAge > 40");
        console.log(
            await students.find({ age: { $gt: 40 } }).toArray()
        );

        // Age < 20
        console.log("\nAge < 20");
        console.log(
            await students.find({ age: { $lt: 20 } }).toArray()
        );

        // Age between 20 and 30
        console.log("\nAge Between 20 and 30");
        console.log(
            await students.find({
                age: { $gte: 20, $lte: 30 }
            }).toArray()
        );

        // CSE Students
        console.log("\nCSE Students");
        console.log(
            await students.find({ Dept: "CSE" }).toArray()
        );

        // CSE and Age > 20
        console.log("\nCSE Students Age > 20");
        console.log(
            await students.find({
                Dept: "CSE",
                age: { $gt: 20 }
            }).toArray()
        );

        // Age not equal to 25
        console.log("\nAge != 25");
        console.log(
            await students.find({
                age: { $ne: 25 }
            }).toArray()
        );

        // Display only name and age
        console.log("\nName and Age Only");
        console.log(
            await students.find(
                {},
                {
                    projection: {
                        name: 1,
                        age: 1,
                        _id: 0
                    }
                }
            ).toArray()
        );

        // Sort ascending
        console.log("\nAge Ascending");
        console.log(
            await students.find().sort({ age: 1 }).toArray()
        );

        // Sort descending
        console.log("\nAge Descending");
        console.log(
            await students.find().sort({ age: -1 }).toArray()
        );

        // First 5 records
        console.log("\nFirst 5 Records");
        console.log(
            await students.find().limit(5).toArray()
        );

        // Update
        await students.updateOne(
            { name: "Rahul" },
            { $set: { age: 20 } }
        );

        console.log("\nAfter Updating Rahul");
        console.log(
            await students.find({ name: "Rahul" }).toArray()
        );

        // Delete
        await students.deleteOne({ name: "Rahul" });

        console.log("\nAfter Deleting Rahul");
        console.log(
            await students.find().toArray()
        );

    } catch (err) {
        console.log("Error:", err);
    } finally {
        await client.close();
    }
}

main();      




Const { MongoClient, ObjectId } = require('mongodb');
const url = 'mongodb://localhost:27017';
const dbName = 'College';
const client = new MongoClient(url);

async function connectDB() {
    try {
        await client.connect();
        console.log('Connected to the database');
    } catch (error) {
        console.error('Error connecting to the database:', error);
    }
}

async function insertStudent(student) {
    const db = client.db(dbName);
    try {
        const result = await db.collection('student').insertOne(student);

        console.log(`Student with id ${result.insertedId} inserted successfully`);

    } catch (err) {
        console.error('Error inserting student:', err);
    }
}

async function updateStudent() {
    const db = client.db(dbName);
    try {

        const result = await db.collection('student').updateOne(
            { _id: new ObjectId('6a33ecff2908482d75b3e905') },
            { $set: { Dept: "CSE" } }
        );
        console.log('Student data updated successfully');
    } catch (err) {
        console.error('Error updating student:', err);
    }
}

async function findAllStudents() {
    const db = client.db(dbName);

    try {
        const students = await db.collection('student').find({}).toArray();
        console.log('All students:', students);
    } catch (err) {
        console.error('Error finding students:', err);
    }
}

async function deleteStudent(Id) {
    const db = client.db(dbName);

    try {
        const result = await db.collection('student').deleteOne(
            { _id: new ObjectId(Id) }
        );
        console.log(`Student with id ${Id} deleted successfully`);
    } catch (err) {
        console.error('Error deleting student:', err);
    }
}

connectDB()
.then(async () => {
    const exampleStudent = {
        name: 'Monisha',
        age: 18,
        cgpa: 6.38,
        Dept: "CSE"
    };

    await insertStudent(exampleStudent);

    await findAllStudents();

    await updateStudent();

    const studentIdToDelete = '6a33f127f9688bc9ac042abe';

    await deleteStudent(studentIdToDelete);

    client.close();

});


