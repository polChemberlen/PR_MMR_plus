import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import cors from 'cors';
import bcrypt from 'bcrypt';

import sequelize, { checkConnectDB } from './Backend/configs/db.js';
import router from './Backend/routes/index.js';
import errorMiddleware from './Backend/middlewares/errorMiddleware.js';

const app = express();
const PORT = process.env.PORT || 3000;


app.use(cors());
app.use(express.json());

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.static(path.join(__dirname, 'Frontend', 'public')));
app.use('/script', express.static(path.join(__dirname, 'Frontend', 'script')));
app.use('/style', express.static(path.join(__dirname, 'Frontend', 'style')));

console.log('Хэш для пароля "admin123":', bcrypt.hashSync('admin123', 5));

app.use('/api', router);

app.use(errorMiddleware);

const start = async () => {
  try {
    await checkConnectDB();
    await sequelize.sync();
    app.listen(PORT, () => console.log('Сервер фурычит на порте ' + PORT));
  } catch (e) {
    console.error('Ошибка при запуске сервера:', e);
  }
};

start();
