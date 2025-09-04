import React, { useState, useEffect, useMemo } from 'react';
import { listenToReadings } from './services/firebase';
import type { Reading, Detections } from './types';
import SummaryCard from './components/SummaryCard';
import RealTimeChart from './components/RealTimeChart';
import InsectCounter from './components/InsectCounter';
import { isWithinLast24Hours, formatTime } from './utils/dateUtils';
import { Thermometer, Droplets, Bug, Clock } from 'lucide-react';

const App: React.FC = () => {
  const [readings, setReadings] = useState<Reading[]>([]);
  const [isFirebaseConfigured, setIsFirebaseConfigured] = useState(true);
  const [lastUpdateTime, setLastUpdateTime] = useState<number | null>(null);

  useEffect(() => {
    try {
      listenToReadings((newReading) => {
        setReadings((prevReadings) => [...prevReadings, newReading]);
        setLastUpdateTime(Date.now());
      });
    } catch (error) {
      // A more robust check for Firebase configuration errors
      if (error instanceof Error && 
          (error.message.includes("Firebase configuration is incomplete") ||
           error.message.includes("invalid-api-key"))) {
        console.error("Firebase is not configured. Please check your services/firebase.ts file.", error.message);
        setIsFirebaseConfigured(false);
      } else {
        console.error("An unexpected Firebase error occurred:", error);
      }
    }
  }, []);

  const recentReadings = useMemo(() => {
    return readings.filter(r => isWithinLast24Hours(r.timestamp));
  }, [readings]);

  const summaryStats = useMemo(() => {
    if (recentReadings.length === 0) {
      return {
        avgTemp: 0,
        avgHumidity: 0,
        totalDetections: 0,
        insectCounts: { mosca: 0, anopheles: 0, aedes: 0 },
      };
    }

    const tempSum = recentReadings.reduce((sum, r) => sum + r.temperatura_c, 0);
    const humiditySum = recentReadings.reduce((sum, r) => sum + r.humedad, 0);
    
    const insectCounts = recentReadings.reduce((acc, r) => {
      acc.mosca += r.detecciones.mosca || 0;
      acc.anopheles += r.detecciones.anopheles || 0;
      acc.aedes += r.detecciones.aedes || 0;
      return acc;
    }, { mosca: 0, anopheles: 0, aedes: 0 });

    const totalDetections = insectCounts.mosca + insectCounts.anopheles + insectCounts.aedes;

    return {
      avgTemp: tempSum / recentReadings.length,
      avgHumidity: humiditySum / recentReadings.length,
      totalDetections,
      insectCounts,
    };
  }, [recentReadings]);

  const lastUpdate = useMemo(() => {
    if (readings.length === 0) return 'N/A';
    const lastReading = readings[readings.length - 1];
    return formatTime(lastReading.timestamp);
  }, [readings]);

  const chartData = useMemo(() => {
    return readings.slice(-50).map(r => ({
      time: formatTime(r.timestamp),
      temperatura_c: r.temperatura_c,
      humedad: r.humedad,
    }));
  }, [readings]);

  if (!isFirebaseConfigured) {
    return (
        <div className="min-h-screen flex items-center justify-center bg-navy p-4">
            <div className="bg-slate rounded-lg p-8 shadow-2xl text-center max-w-lg">
                <h1 className="text-3xl font-bold text-rose-500 mb-4">Firebase Configuration Error</h1>
                <p className="text-slate-300 text-lg">
                    Could not connect to Firebase. Please make sure you have entered your credentials correctly in the <code className="bg-light-slate px-2 py-1 rounded font-mono text-sm">src/services/firebase.ts</code> file.
                </p>
            </div>
        </div>
    );
  }

  return (
    <div className="min-h-screen bg-navy p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <header className="mb-8">
          <h1 className="text-4xl font-bold text-white tracking-tight">IoT Mosquito Monitor Dashboard</h1>
          <p className="text-slate-400 mt-1">Real-time data from ESP32-S3 sensors</p>
        </header>

        <main className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-6">
          <SummaryCard title="Avg. Temperature" value={summaryStats.avgTemp.toFixed(2)} unit="°C" icon={<Thermometer className="w-8 h-8 text-amber-400" />} />
          <SummaryCard title="Avg. Humidity" value={summaryStats.avgHumidity.toFixed(2)} unit="%" icon={<Droplets className="w-8 h-8 text-sky-400" />} />
          <SummaryCard title="Total Detections" value={summaryStats.totalDetections.toString()} unit="Last 24h" icon={<Bug className="w-8 h-8 text-emerald-400" />} />
          <SummaryCard title="Last Update" value={lastUpdate} unit="" icon={<Clock className="w-8 h-8 text-cyan-400" />} lastUpdateTime={lastUpdateTime} isHighlightable={true} />
        </main>
        
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <RealTimeChart data={chartData} title="Temperature (°C) Evolution" dataKey="temperatura_c" stroke="#f59e0b" />
          <RealTimeChart data={chartData} title="Humidity (%) Evolution" dataKey="humedad" stroke="#38bdf8" />
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-white mb-4">Insect Detections (Last 24h)</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <InsectCounter name="Flies" count={summaryStats.insectCounts.mosca} colorClass="from-rose-500 to-rose-700" />
            <InsectCounter name="Anopheles" count={summaryStats.insectCounts.anopheles} colorClass="from-emerald-500 to-emerald-700" />
            <InsectCounter name="Aedes" count={summaryStats.insectCounts.aedes} colorClass="from-amber-500 to-amber-700" />
          </div>
        </section>

      </div>
    </div>
  );
}

export default App;