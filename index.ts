// Entry point for the Fuzzy Logic API

import express from 'express';
import fuzzyLogicRoutes from './routes/fuzzyLogicRoutes';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use('/api/fuzzy', fuzzyLogicRoutes);

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});