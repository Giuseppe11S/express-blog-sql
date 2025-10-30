
//import di mysql2 
const acqSql = require('mysql2');

require('dotenv').config();


// connessione a mysql

const connection = acqSql.createConnection(
  {
    host: 'localhost',
    user: 'root',  
    password: process.env.DB_PASSWORD,
    database: 'blog_db' 
  }
)

// errore in caso di connessione non riuscita
connection.connect( err => {
  if(err) throw err;
  console.log('Connessione al database riuscita');
  
})

module.exports = connection;