import { useState } from 'react';
export default function Batsman(){
    let [runs , setRuns] = useState(0);
    let [six, setSix] = useState(0)
    const handleSingle =()=>{
        let updatedRuns = runs+1;
        setRuns(updatedRuns);
    }
    let cnt=0;
    const handleFour=()=>{
        setRuns(runs+4);
    }
    const handleSix=()=>{
        setSix(six+1);
        setRuns(runs+6);
    }
    return (
        <div>
            <h3>Virat Kohli </h3>
            <p>Number of Six : {six}</p>
            {
                runs>=50 && <p>Virat score is 50</p>
            }
            <h3>Runs : {runs}</h3>
            <button onClick={handleSingle}>Single</button>
            <button onClick={handleFour}>Four</button>
            <button onClick={handleSix}>Six</button>
        </div>
    )
}