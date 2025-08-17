import mysql from 'mysql2'; 


const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'Jaga@2004',
    database: 'missu',
  });


  export default db;