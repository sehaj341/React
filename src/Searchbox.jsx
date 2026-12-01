import TextField from '@mui/material/TextField';
import {useState} from "react"
import Button from '@mui/material/Button';
import "./Searchbox.css"
const API_KEYY = import.meta.env.VITE_API_KEY;
export default function Searchbox({updateInfo}){
     let [city,setCity]=useState("");
     let [error,setError]=useState(false);
     const API_URL="https://api.openweathermap.org/data/2.5/weather";
   
    let getWeatherInfo=async()=>{
        try{
             let response=await fetch(`${API_URL}?q=${city}&appid=${API_KEYY}`);
let jsonResponse=await response.json();
let result={
    city:city,
    temp:jsonResponse.main.temp,
    tempMin:jsonResponse.main.temp_min,
    tempMax:jsonResponse.main.temp_max,
    humidity:jsonResponse.main.humidity,
    feelsLike:jsonResponse.main.feels_like,
    weather:jsonResponse.weather[0].description,
}
console.log(result);
return result;
        }catch(err){
           throw err;
        }

    }
   
    let handleChange=(event)=>{
        setCity(event.target.value);
    }
    let handleSubmit=async (event)=>{
        try{
             event.preventDefault();
      console.log(city);
     
    let newInfo= await getWeatherInfo();
    updateInfo(newInfo);
        }catch(err){
            setError(true);
        }
     
      
      
    }
return(
    <div className="Searchbox">
        <form onSubmit={handleSubmit}>
             <TextField id="city" label="City Name" variant="outlined" required value={city} onChange={handleChange} />
             <br></br>
             <br></br>
             <Button variant="contained" type="submit">Search</Button>
            {error && <p style={{color:"red "}}>No such place exists!</p>}
        </form>
        
    </div>
)
}