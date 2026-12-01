import { useEffect, useState} from "react";

export default function App() {
  const [seconds, setSeconds] = useState<number>(0);

  const [isRunning, setIsRunning] = useState<boolean>(false);

  useEffect(() => {
    if(!isRunning) return;

    const intervalId = setInterval(() => {
      setSeconds(prevSeconds=> prevSeconds + 1);
    }, 1000);

    return () => clearInterval(intervalId);
  }, [isRunning]);

  const handleStart = () => {
    setIsRunning(true);
  };

  const handleStop = () => {
    setIsRunning(false);
  };

  const handleReset = () => {
    setIsRunning(false);
    setSeconds(0);
  };

  return (
    <div className="p-4 text-center">
      <h1>Cronómetro</h1>
      <p>Time: {seconds} seconds</p>
      <button onClick={handleStart}>Iniciar</button>
      <button onClick={handleStop}>Parar</button>
      <button onClick={handleReset}>Reinciar</button>
    </div>
  );
}