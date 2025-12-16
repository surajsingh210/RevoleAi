// import express from'express';
// import cors from 'cors';
// import 'dotenv/config';
// import { clerkMiddleware, requireAuth } from '@clerk/express'
// import aiRouter from './routes/aiRoutes.js';


// const app = express()

// app.use(cors())
// app.use(express.json())
// app.use(clerkMiddleware())

// app.get('/', (req, res) =>res.send('server is Live!'))

// app.use(requireAuth())

// app.use('api/ai', aiRouter)

// const PORT = process.env.PORT || 3000;

// app.listen(PORT, ()=>{
//     console.log('Serveris running on port', PORT)
// })

import express from 'express';
import cors from 'cors';
import 'dotenv/config';
import { clerkMiddleware, requireAuth } from '@clerk/express';
import aiRouter from './routes/aiRoutes.js';

const app = express();

app.use(cors());
app.use(express.json());
app.use(clerkMiddleware());

app.get('/', (req, res) => res.send('Server is live!'));

// ✅ Place the requireAuth middleware on specific routes or globally *before* protected routes
app.use('/api/ai', requireAuth(), aiRouter);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log('Server is running on port', PORT);
});
