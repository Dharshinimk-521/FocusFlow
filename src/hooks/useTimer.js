import useUser from "./useUser";

function useTimer() {
    const { 
        timeLeft, 
        setTimeLeft,
        isRunning, 
        setIsRunning,
        sessions, 
        setTimerMode,
        timerTotal,
        setTimerTotal
    } = useUser();

    const start  = () => setIsRunning(true);
    const pause  = () => setIsRunning(false);
    const reset  = () => {
        setIsRunning(false);
        setTimeLeft(timerTotal);
    };
    
    const short = () => {
        setIsRunning(false);
        setTimerMode('Short Break');
        setTimerTotal(5 * 60);
        setTimeLeft(5 * 60);
    };

    const long = () => {
        setIsRunning(false);
        setTimerMode('Long Break');
        setTimerTotal(15 * 60);
        setTimeLeft(15 * 60);
    };

    const focus = () => {
        setIsRunning(false);
        setTimerMode('Focus');
        setTimerTotal(25 * 60);
        setTimeLeft(25 * 60);
    };

    const format = (secs) => {
        const m = String(Math.floor(secs / 60)).padStart(2, "0");
        const s = String(secs % 60).padStart(2, "0");
        return `${m}:${s}`;
    };

    return {
        timeLeft,
        isRunning,
        sessions,
        display: format(timeLeft),
        start,
        pause,
        reset,
        short,
        long,
        focus
    };
}

export default useTimer;