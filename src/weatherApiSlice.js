import { createSlice,createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

export const fetchWeather=createAsyncThunk("WeatherApi/fetchWeather",async()=>{
  const response= await axios.get('https://api.openweathermap.org/data/2.5/weather?lat=35.29048000&lon=36.04490000&appid=885053157ba1c292e7802dca6d9efb60');
    const responseTemp=Math.round(response.data.main.temp-272.15);
    const description=response.data.weather[0].description;
    const min=Math.round(response.data.main.temp_min-272.15);
    const max=Math.round(response.data.main.temp_max-272.15);
    const responseIcon=response.data.weather[0].icon;
    console.log(response);
    return({number:responseTemp,min,max,description,icon:`https://openweathermap.org/img/wn/${responseIcon}@2x.png`});
});

export const weatherApiSlice = createSlice({
  name: 'weatherApi',
  initialState:{
    result:"empty",
    weather:{},
    isLoading:false,
  },
  reducers: {
    changeResult:(state,action)=>{
         state.result="changed";
    }
  },
  extraReducers(builder){
    builder.addCase(fetchWeather.pending,(state,action)=>{
      state.isLoading=true;
    }).addCase(fetchWeather.fulfilled,(state,action)=>{
      state.isLoading=false;
      state.weather=action.payload;
    }).addCase(fetchWeather.rejected,(state,action)=>{
      state.isLoading=false;
    });
  },
});

export const {changeResult}=weatherApiSlice.actions;

export default weatherApiSlice.reducer;
