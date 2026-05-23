import express from 'express';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import veterinaryRoutes from './routes/veterinaryRoutes.js';

const app = express();
app.use(express.json());

dotenv.config();

connectDB();

//app.use('/', () => {
//    res.send("Hola NodeJS");
//});

app.use('/api/veterinarians', veterinaryRoutes);

const PORT = process.env.PORT || 4000;


app.listen(PORT, () => {
    console.log(`Servidor ejecutandose en el puerto ${PORT}`);
});
