export interface HealthReading {
  timestamp: Date;
  heartRate: number;
  spo2: number;
  temperature: number;
  hemoglobin: number;
}

function randomInRange(min: number, max: number, decimals = 0): number {
  const val = Math.random() * (max - min) + min;
  return Number(val.toFixed(decimals));
}

let prevHR = 78;
let prevSpO2 = 97;
let prevTemp = 36.6;
let prevHb = 13.5;

function smoothValue(prev: number, target: number, factor = 0.3): number {
  return prev + (target - prev) * factor;
}

function calculateMockHemoglobin(hr: number, spo2: number): number {
  const targetHb = 12.5 + (spo2 / 100) + (hr / 500); 
  
  prevHb = smoothValue(prevHb, targetHb, 0.05); 
  
  const randomNoise = (Math.random() * 0.2) - 0.1; 
  
  return Number((prevHb + randomNoise).toFixed(1));
}

export function generateReading(): HealthReading {
  const rawHR = randomInRange(65, 95);
  const rawSpO2 = randomInRange(94, 100);
  const rawTemp = randomInRange(36.0, 37.8, 1);

  prevHR = smoothValue(prevHR, rawHR);
  prevSpO2 = smoothValue(prevSpO2, rawSpO2);
  prevTemp = smoothValue(prevTemp, rawTemp, 0.2);

  const currentHR = Math.round(prevHR);
  const currentSpO2 = Math.round(prevSpO2);

  return {
    timestamp: new Date(),
    heartRate: currentHR,
    spo2: currentSpO2,
    temperature: Number(prevTemp.toFixed(1)),
    hemoglobin: calculateMockHemoglobin(currentHR, currentSpO2),
  };
}

export function generateHistoricalData(hours = 24): HealthReading[] {
  const data: HealthReading[] = [];
  const now = Date.now();
  const intervalMs = (hours * 60 * 60 * 1000) / 288;

  for (let i = 288; i >= 0; i--) {
    const timestamp = new Date(now - i * intervalMs);
    const hour = timestamp.getHours();
    const isNight = hour >= 22 || hour <= 6;
    const isMorning = hour >= 6 && hour <= 9;

    const hrBase = isNight ? 62 : isMorning ? 72 : 78;
    const hrRange = isNight ? 8 : 15;

    const hRate = Math.round(hrBase + Math.random() * hrRange);
    const sO2 = Math.round(95 + Math.random() * 5);

    data.push({
      timestamp,
      heartRate: hRate,
      spo2: sO2,
      temperature: Number((36.0 + Math.random() * 1.2 + (isNight ? -0.3 : 0.2)).toFixed(1)),
      hemoglobin: calculateMockHemoglobin(hRate, sO2),
    });
  }
  return data;
}