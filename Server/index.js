import express from 'express';
import cors from 'cors';
import authRoutes from './routes/auth.js';
import departmentRouter from './routes/department.js';
import employeeRouter from './routes/employee.js';
import connectToDatabase from './db/db.js';

connectToDatabase()
const app = express()
const PORT = process.env.PORT || 5000;
app.use( cors() )
app.use( express.json() )
app.use( express.static( 'public/' ) )
//app.use( express.static( path.join( __dirname, 'public' ) ) );
app.use( '/api/auth', authRoutes )
app.use( '/api/department', departmentRouter )
app.use( '/api/employee', employeeRouter )

app.listen( PORT, () => {
    console.log( `Server is Running on port ${PORT}` )
} );
