import { useEffect, useState } from "react";


export default function LiveClock() {
    const [currentTime, setCurrentTime] = useState(new Date().toLocaleString())
    const [running, setRunning] = useState(false);

    useEffect(() => {
        let intervalId;
        if (running) {
            intervalId = setInterval(() => {
                setCurrentTime(new Date().toLocaleString())
            }, 1000)
        }
        return () => clearInterval(intervalId)
    }, [running])

    return (
        <>
            <div>
                <h1>⏰Live Clock</h1>
                <p>Current Time: {currentTime}</p>
                <button onClick={() => setRunning(true)}>Start</button>
                <button onClick={() => setRunning(stop)}>Stop</button>
            </div>
        </>
    )
}