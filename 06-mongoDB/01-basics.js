// natours-test is a db name and tours is the collection name and then come the documents
// which are in JSON format

// PS C:\Users\ASUS> mongosh
// mongosh is used to open mongoshell in terminal

// test> use natours-test
// // use command is used to create or switch to a database. If the database does not exist, it will be created when you first store data in that database.
// switched to db natours-test
// natours-test> db.tours.insertOne({name:"the forest hiker", price : 299, rating:4.8})
// {
//   acknowledged: true,
//   insertedId: ObjectId('69c89fa97c9e661a223682d1')
// }
// this is used to insert a document in the tours collection. If the collection does not exist, it will be created automatically when you insert the first document.

// natours-test> db.tours.find()
// find() is used to query the documents in the collection. It returns a cursor to the documents that match the query criteria. If no criteria is specified, it returns all documents in the collection.

// natours-test> show dbs
// admin         40.00 KiB
// config        72.00 KiB
// myfirstdb     40.00 KiB
// natours-test  40.00 KiB
// seconddb      40.00 KiB
// show dbs command is used to list all the databases in the MongoDB server. It shows the name of the database and its size on disk.

// natours-test> use seconddb
// switched to db seconddb

// seconddb> show collections
// products

// natours-test> quit()
// quit() is used to exit the mongosh shell and return to the terminal.
