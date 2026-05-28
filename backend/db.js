const mysql = require("mysql2");

const db = mysql.createConnection({

host: "localhost",

user: "root",

password: "Solgy@2006",

database: "shecanfoundation"

});

db.connect((error) => {

if (error) {

console.log("Database Connection Failed");

console.log(error);

} else {

console.log("MySQL Connected Successfully");

}

});

module.exports = db;