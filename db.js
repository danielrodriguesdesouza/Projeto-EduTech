<<<<<<< HEAD
const mysql = require("mysq12/promise");
=======
const mysql =require("mysql2/promise");
>>>>>>> 5afaaf58d1bd005b24cd0cfa0279b02532d0639b
require("dotenv").config();

const db = mysql.createPool({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    ssl: {rejectUnauthorized:false},
    waitforConnections: true,
    connectionLimit:10
})

module.exports=db;