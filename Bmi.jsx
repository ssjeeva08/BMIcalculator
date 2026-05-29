import React, { useState } from 'react'
import underweight from '../assets/underweight.jpg'
import normal from '../assets/normal.jpg'
import overweight from '../assets/overweight.jpg'
import obese from '../assets/obese.jpg'

function Bmi() {
    const [height,setHeight]=useState("");
    const [weight,setWeight]=useState("");
    const [heightUnit,setHeightUnit]=useState("cm");
    const [weightUnit,setWeightUnit]=useState("kg");
    const [bmi,setBmi]=useState("");
    const [status,setStatus]=useState("");
    const [image,setImage]=useState(null);
    const [showResult,setShowResult]=useState(false);


    const calculateBmi=()=>{
      if (!height||!weight ){
        alert('Please enter height and weight');
        return;
      }
      let finalHeight=height;
      let finalWeight=weight;
      
      if(heightUnit=='cm'){
        finalHeight=height/100;
      }
      else{
        finalHeight=height*0.0254;
      }
      if(weightUnit=='pounds'){
        finalWeight=weight*0.453592;
      }
      const result=(
        finalWeight/(finalHeight*finalHeight)).toFixed(2);


      setBmi(result);
      if(result<18.5){
        setStatus("Underweight");
        setImage(underweight);
        

      }
      else if (result>=18 && result<25){
        setStatus("Normal");        
        setImage(normal);
      }
      else if(result>=25 && result<=30){
        setStatus("Overweight")        
        setImage(overweight);
      }
      else{
        setStatus("obese");
        setImage(obese);
      }
      setShowResult(true)
    }
    const reset=()=>{
      setHeight('');
      setWeight('');
      setBmi('');
      setStatus('');
      setImage(null);
      setShowResult(false);
    }

  return (   
    <div style={{border:'2px solid black', width:'400px',margin:'auto',marginTop:'50px',height:'auto',background:'beige'}}>
      <h1 style={{color:"black"}}>BMI Calculator</h1>
      {!showResult &&(
        <div>       
          Enter your Height: <input type='number' placeholder='Enter' onChange={(e)=>setHeight(e.target.value)}/>
          <select value={heightUnit} onChange={(e)=>setHeightUnit(e.target.value)}>
            <option value='cm'>cm</option>
            <option value='inch'>inch</option>
          </select>
          <br/><br/>
          Enter your Weight: <input type='number' placeholder='Enter ' onChange={(e)=>setWeight(e.target.value)}/>
          <select value={weightUnit} onChange={(e)=>setWeightUnit(e.target.value)}>
            <option value='kg'>kg</option>
            <option value='pounds'>Pounds</option>
          </select>
          <br/><br/>
          <button onClick={calculateBmi}>Calculate Your BMI</button>
          <br/><br/>
      </div>
      )

      }
      {
        showResult &&(
        <div>
      <h3>Your BMI: {bmi}</h3>
      
      <h3>Your Status: {status}</h3>

      {image && (
        <img src={image} alt={status} width="150" />
      )}
      <br/><br/>
      <button onClick={reset}>Go Back</button>
      <br/><br/>
      </div>
      )
    }
    </div>
  )
}

export default Bmi