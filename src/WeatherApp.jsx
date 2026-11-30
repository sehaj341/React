import Infobox from "./Infobox";
import Searchbox from "./Searchbox";
import {useState} from "react"
export default function WeatherApp(){
    const [weather,setWeather]=useState({
          city:"Delhi",
        feelsLike : 36.59,
     humidity : 58,
     temp : 32.05,
    tempMax : 32.05,
   tempMin : 32.05,
   weather : "haze"
    });

    let updateInfo=(newInfo)=>{
      setWeather(newInfo);
    }
 return(
    <div style={{textAlign:"center"}}>
        <h1>Weather App</h1>
        <Searchbox updateInfo={updateInfo}/>
        <Infobox info={weather}/>
    </div>
 )
}