import mysql from 'mysql2'

const sql = await mysql.createConnection({
    host : '',  // port
    user:'',
    password : '',
    database: ''

})

const [rows] = await sql.execute(
    'SELECT * FROM table where user_id =101'
)

