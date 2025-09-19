import logo from './logo.svg';
import './App.css';
import { createTheme, ThemeProvider } from '@mui/material/styles';

import { useEffect,useState } from 'react';
import { useTranslation } from 'react-i18next';

import { useSelector, useDispatch } from 'react-redux';
import { changeResult } from './weatherApiSlice';
import { fetchWeather } from './weatherApiSlice';

import Container from '@mui/material/Container';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import CloudIcon from '@mui/icons-material/Cloud';
import CircularProgress from '@mui/material/CircularProgress';

import moment from 'moment';
import 'moment/locale/ar';

moment.locale('ar');



const theme = createTheme({
  typography: {
    fontFamily: ["IBM"]
  },
});

function App() {
  const { t, i18n } = useTranslation();

  const isLoading=useSelector((state)=>{
    return state.weather.isLoading;
  });
  const temp=useSelector((state)=>{
    return state.weather.weather;
  });
  
  const dispatch = useDispatch();

  const[dateAndTime,setDateAndTime]=useState("");
  const[locale,setLocale]=useState("ar");

  function handleLanguageClick(){
    if(locale=="en"){
      setLocale("ar");
      i18n.changeLanguage("ar");
      moment.locale('ar');
    }else{
      setLocale("en");
      i18n.changeLanguage("en");
      moment.locale('en');
    }
    setDateAndTime(moment().format('MMMM Do YYYY, h:mm:ss a'));
  }
  useEffect(()=>{
    // dispatch(changeResult());
    dispatch(fetchWeather());
    i18n.changeLanguage(locale);
  },[]);
  useEffect(()=>{
    setDateAndTime(moment().format('MMMM Do YYYY, h:mm:ss a'));
    const controller = new AbortController();
  });
  return (
    <ThemeProvider theme={theme}>
      <div className="App">
      <Container maxWidth="sm" className='container'>
        <div style={{height:"100vh",display:"flex",justifyContent:"center",alignItems:"center",flexDirection:"column"}} 
        dir={locale=="ar"?"rtl":"ltr"}>
          <div style={{background:"rgb(28 52 91/36%)",padding:"20px",width:"100%",borderRadius:"15px"}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",color:"white"}} className='dir'>
              <Typography variant="h2" style={{marginRight:"10px",fontWeight:600}}>
                {t("Jableh")}
              </Typography>
              <Typography variant="h5" style={{marginRight:"10px"}}>
                {t(dateAndTime)}
              </Typography>
              </div>
              <hr/>
              <div style={{display:"flex",justifyContent:"space-around",alignItems:"center",color:"white"}} className='dir'>
                <div>
                  <div style={{display:"flex",justifyContent:"center",alignItems:"center"}}>
                    {isLoading?<CircularProgress style={{color:"white"}}/>:""}
                    <Typography variant="h2">
                      {temp.number}
                    </Typography>
                    <img src={temp.icon}/>
                  </div>
                  <Typography variant="h6">
                    {t(temp.description)}
                  </Typography>
                  <div style={{display:"flex",alignItems:"center",justifyContent:"space-around"}}>
                    <h5>{t("min")}:{temp.min}</h5>
                    <h5 style={{margin:"0 10px"}}>|</h5>
                    <h5>{t("max")}:{temp.max}</h5>
                  </div>
                </div>
                <CloudIcon style={{fontSize:"100px",color:"white"}}/>
              </div>
            </div>
          <Button variant="text" style={{color:"white",width:"100%",display:"flex",justifyContent:"end",marginTop:"20px"}}
          onClick={handleLanguageClick}
          >{locale=="en"?"Arabic":"انجليزي"}</Button>
        </div>
      </Container>
      </div>
    </ThemeProvider>
  );
}

export default App;
