import express from 'express'
import type { Request, Response, NextFunction } from 'express'

import DrinkController from './domain/Drink/DrinkController.js'

const app = express();
const PORT = 3300;

app.get('/', (req: Request, res: Response) => {
  res.send('Hello, TypeScript Server!');
});

const drinkController = new DrinkController()
app.get('/beer', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await drinkController.getBeer()
    res.json(data)
  } catch (e) {
    next(e)
  }
})

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
