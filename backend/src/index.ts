import express, { Request, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { PrismaClient } from '@prisma/client';

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;
const prisma = new PrismaClient();

app.use(cors());
app.use(express.json());

app.get('/health', (req: Request, res: Response) => {
  res.status(200).json({ status: 'ok', message: 'DriveDrop API is running' });
});

// Fetch Car by UUID (For Shops Scanning the QR Code)
app.get('/api/car/:uuid', async (req: Request, res: Response) => {
  try {
    const { uuid } = req.params;
    const car = await prisma.car.findUnique({
      where: { uuid },
      include: { 
        user: { select: { name: true, phone: true } }, 
        oilChanges: { orderBy: { date: 'desc' }, take: 5 } 
      }
    });

    if (!car) {
      return res.status(404).json({ error: 'Car not found' });
    }

    res.json(car);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Fetch all cars for a specific user
app.get('/api/users/:userId/cars', async (req: Request, res: Response) => {
  try {
    const { userId } = req.params;
    const cars = await prisma.car.findMany({
      where: { userId },
      include: {
        oilChanges: { orderBy: { date: 'desc' }, take: 1 },
        reminders: true
      }
    });
    res.json(cars);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch cars' });
  }
});

// Add a manual oil change record
app.post('/api/maintenance', async (req: Request, res: Response) => {
  try {
    const { carId, oilType, grade, currentMileage, nextMileage, oilFilter } = req.body;
    
    const oilChange = await prisma.oilChange.create({
      data: {
        carId,
        oilType,
        grade,
        currentMileage: parseInt(currentMileage),
        nextMileage: parseInt(nextMileage),
        oilFilter: Boolean(oilFilter),
        // shopId is null because it's manual
      }
    });

    res.status(201).json(oilChange);
  } catch (error) {
    res.status(500).json({ error: 'Failed to add maintenance record' });
  }
});

// Add a reminder
app.post('/api/reminders', async (req: Request, res: Response) => {
  try {
    const { userId, carId, type, title, expiryDate } = req.body;
    
    // In free tier, we would check if they exceeded their custom limit here.

    const reminder = await prisma.reminder.create({
      data: {
        userId,
        carId,
        type, // e.g. "INSURANCE", "INSPECTION", "CUSTOM"
        title,
        expiryDate: new Date(expiryDate)
      }
    });

    res.status(201).json(reminder);
  } catch (error) {
    res.status(500).json({ error: 'Failed to add reminder' });
  }
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
