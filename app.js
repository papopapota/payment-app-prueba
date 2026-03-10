import express from 'express';
import cors from 'cors';
import paymentRoutes from './routes/payment.js';

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/v1/payments', paymentRoutes);
app.get('/', (req, res) => {
    res.send('Bienvenido a la API de pagos');
});
const port = process.env.PORT || 3000;


app.listen(port, () => {
    console.log(`Servidor escuchando en el puerto ${port}`);
});




export default app;