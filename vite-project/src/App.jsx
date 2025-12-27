import { useState } from 'react';
import { useEffect } from 'react'
import './App.css'
import LoggerComponent from './assets/Components/LoggerComponent';
import TimerComponent from './assets/Components/TimerComponent';
import ResizeComponent from './assets/Components/ResizeComponent';
import MultiEffectComponent from './assets/Components/MultiEffectComponent';

function App() {
// const [count,setCount] = useState(0);
// const [total,setTotal] = useState(1);

//VARIATION 1
//SYNTAX- Runs on every render 

//  useEffect(()=>{
//   alert("i will run on each render")
// });

//VARIATION 2

//SYNTAX- Runs on 1st render only 
//  useEffect(()=>{
//   alert("I will run only on first render");
//  }, [])

 //VARIATION 3

//  useEffect(()=>{
//   alert("I will run every time when count is updated")
//  }, [count])



 //VARIATION 4 
 //MULTIPLE DEPENDENCIES

//  useEffect(()=>{
//   alert("I will run everytime when count/total is updated")
//  }, [count] [total])


 //VARIATION 5
 //A CLEANUP FUNCTION HAS BEEN ADDED

//  useEffect(()=>{
//  alert("count is updated");
//  return()=>{
//     alert("count is unmounted from UI");
//   }
//  },[count])


// function handleClick(){
//   setCount(count+1);
// }

// function handleTotalClick(){
//   setTotal(total+1);
// }

  return (
   <div>
    {/* <LoggerComponent /> */}
    {/* <TimerComponent /> */}
    {/* <ResizeComponent /> */}
    <MultiEffectComponent />

    {/* <button onClick={handleClick}>update Count </button>
    <br />
    Count is: {count}
     <br />
    <button onClick={handleTotalClick}>update Total </button>
    <br />
    Total is: {total} */}
   </div>
  )
}

export default App 



  