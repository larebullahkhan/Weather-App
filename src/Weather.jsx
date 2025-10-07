import SearchBox from './SearchBox'
import InfoBox from './InfoBox'
import { useState } from 'react'
export default function Weather(){
    let [weatherinfo,SetWeatherInfo]=useState({
        city: "Delhi",
  feelslike: 24.84,
  temp: 25.05,
  tempMin: 25.05,
  tempMax: 25.05,
  humidity: 47,
  weather: "haze",

    });
    let updateinfo=(newinfo)=>{
        SetWeatherInfo(newinfo);
    }
  return (
    <>
    <h2>Weather App by Lareb</h2>
    <SearchBox updateinfo={updateinfo}></SearchBox>
     <InfoBox info={weatherinfo}></InfoBox>
    </>
  )
}