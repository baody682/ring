import { Heart, Droplets, Thermometer, Box } from "lucide-react";
import { useHealthStream } from "@/hooks/useHealthStream";
import { CircularGauge } from "@/components/health/CircularGauge";
import { VitalCard } from "@/components/health/VitalCard";
import { HealthScore } from "@/components/health/HealthScore";
import { LiveChart } from "@/components/health/LiveChart";
import { AlertBanner } from "@/components/health/AlertBanner";
import { WeeklyStats } from "@/components/health/WeeklyStats";
import { RingModel } from "@/components/health/RingModel";
import { motion } from "framer-motion";

export default function Dashboard() {
  const { currentReading, liveReadings, alerts, dismissAlert, isStreaming, toggleStream } = useHealthStream();

  return (
    <div className="space-y-6">
      {/* 1. Alerts Section */}
      {alerts.length > 0 && <AlertBanner alerts={alerts} onDismiss={dismissAlert} />}

      {/* 2. Health Score - Full Width */}
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
        <HealthScore reading={currentReading} />
      </motion.div>

      {/* 3. Live Gauges Section */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }} 
        animate={{ opacity: 1, y: 0 }} 
        className="glass-card p-6"
      >
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <h2 className="text-sm font-medium text-muted-foreground tracking-tight uppercase">Real-Time Vitals</h2>
          </div>
          <button
            onClick={toggleStream}
            className={`text-[10px] uppercase tracking-widest font-bold px-4 py-1.5 rounded-full transition-all border ${
              isStreaming 
                ? "bg-primary/10 text-primary border-primary/20" 
                : "bg-muted text-muted-foreground border-transparent"
            }`}
          >
            {isStreaming ? "● Connection Live" : "○ Connection Paused"}
          </button>
        </div>

        <div className="flex justify-around flex-wrap gap-8">
          <CircularGauge
            value={currentReading.heartRate}
            min={40}
            max={140}
            label="Heart Rate"
            unit="BPM"
            colorClass="gradient-heart"
            glowClass="glow-heart"
          />
          <CircularGauge
            value={currentReading.hemoglobin}
            min={5}
            max={20}
            label="Hemoglobin"
            unit="g/dL"
            colorClass="gradient-heart"
            glowClass="glow-temp"
          />
          <CircularGauge
            value={currentReading.spo2}
            min={85}
            max={100}
            label="Blood Oxygen"
            unit="%"
            colorClass="gradient-spo2"
            glowClass="glow-spo2"
          />
          <CircularGauge
            value={currentReading.temperature}
            min={35}
            max={40}
            label="Temperature"
            unit="°C"
            colorClass="gradient-temp"
            glowClass="glow-temp"
          />
        </div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }} 
        animate={{ opacity: 1, scale: 1 }}
        className="w-full"
      >
        <RingModel />
      </motion.div>

      <WeeklyStats />

      {liveReadings.length > 2 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <LiveChart data={liveReadings} metric="heartRate" color="hsl(0, 80%, 60%)" label="Heart Rate" />
          <LiveChart data={liveReadings} metric="spo2" color="hsl(200, 85%, 55%)" label="SpO2" />
          <LiveChart data={liveReadings} metric="temperature" color="hsl(38, 92%, 55%)" label="Temperature" />
          <LiveChart data={liveReadings} metric="hemoglobin" color="hsl(350, 70%, 50%)" label="Hemoglobin" />
        </div>
      )}
    </div>
  );
}