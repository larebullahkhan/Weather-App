import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import SunnyIcon from '@mui/icons-material/Sunny';
import UmbrellaIcon from '@mui/icons-material/Umbrella';
import AcUnitIcon from '@mui/icons-material/AcUnit';

export default  function InfoBox({info}){
   
    let img_url="https://images.unsplash.com/photo-1677167721375-88088668791e?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
    

    let Hot_URL="https://media.istockphoto.com/id/2204400814/photo/couple-fanning-themselves-wiping-sweat-while-sitting-on-sofa-during-intense-summer-heat.jpg?s=1024x1024&w=is&k=20&c=gW8Z2slMFtyewN9OpVr3oulE0XvnO2ZsHAn2mHkOo3Y=";
    let COLD_URL="https://images.unsplash.com/photo-1477468572316-36979010099d?q=80&w=1332&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";

    let RAIN_URL="https://images.unsplash.com/photo-1515694346937-94d85e41e6f0?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
      

return ( 
<>
 <Card sx={{ maxWidth: 345 }}>
      <CardMedia
        sx={{ height: 140 }}
        image={info.humidity>90?RAIN_URL: info.temp> 15 ?Hot_URL:COLD_URL}
        title="green iguana"
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
            {info.city}{info.humidity>90?<UmbrellaIcon/>: info.temp> 15 ?<SunnyIcon></SunnyIcon>:<AcUnitIcon/>}
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
         <p>Temperature = {info.temp}&deg;C</p>
       <p>Humidity = {info.humidity}</p>
        <p>Min Temp = {info.tempMin}&deg;C</p>
        <p>Max Temp = {info.tempMax}&deg;C</p>
            <p>
            The weather can be described as <i>{info.weather}</i> and feels
                 like {info.feelslike}&deg;C
                </p>
        </Typography>
      </CardContent>
      
    </Card>

</>
)
}