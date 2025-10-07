import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import { useState } from 'react';
export default function SearchBox({updateinfo}){
    let [city,setCity]=useState("");
    let [error,setError]=useState(false);
    let Api_url="https://api.openweathermap.org/data/2.5/weather";
    let Api_key="1031e82180981b48e6b9fba105594774";


    let weatherinfo= async ()=>{
        try{
             let response = await fetch(`${Api_url}?q=${city}&appid=${Api_key}&units=metric`);
        let responsejson= await response.json();
        let res={
            city:city,
            temp: responsejson.main.temp,
            tempMin: responsejson.main.temp_min,
            tempMax: responsejson.main.temp_max,
            humidity: responsejson.main.humidity,
            feelsLike: responsejson.main.feels_ike,
            weather: responsejson.weather[0].description,
        }
        return res;
        } catch(err){
                throw err;
        }
      
    }
    let handlechange=(evt)=>{
        setCity(evt.target.value) ;
    }
    let handlesubmit= async (evt)=>{
  try{
     evt.preventDefault();
    console.log(city);
     setCity("");
     let newinfo= await weatherinfo();
     updateinfo(newinfo);
  } catch(err){
     setError(true);
  }
    }
    return(
        <>
        <form onSubmit={handlesubmit}> 
       <TextField id="outlined-basic" 
       label="Outlined" 
       variant="outlined" 
        value={city} 
        required
        onChange={handlechange}/>
        <br />
        <br />
        <Button variant="contained" type='submit'>Search</Button>
      </form>
     {error&&<p style={{color:"red"}}>No Such place Exists!</p> }
        </>
    )
}