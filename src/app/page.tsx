"use client";
import './home.css';
import { useEffect, useState } from 'react';
import { useQuery } from '@tanstack/react-query';

export default function Home() {
  const [city, setCity] = useState("");

  const { data: weather, refetch, isError, isLoading } = useQuery({
    queryKey: ["city"],
    queryFn: async () => {
      const result = await fetch(`https://api.openweathermap.org/data/2.5/weather?units=metric&appid=c9ba6e3acb09bd4a531c5f4bca42de50&q=${city}`);
      const res = await result.json();
      return res;
    },
  });

  useEffect(() => {
    refetch();
  }, [city, refetch]);

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (isError) {
    return <div>Error fetching weather data.</div>;
  }

  return (
    <div className='card'>
      <div className='search'>
        <input
          type='text'
          placeholder='Enter city name'
          style={{ color: 'black' }}
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <button onClick={()=>refetch()}>
          <img src='./Assets/search.png' alt='Search' className='  mx-auto' />
        </button>
      </div>

      {weather && (
        <div className='weather'>
          <img src="./Assets/rain.png" className='  mx-auto' alt="Weather Icon" />
          <h1 className='temp'>{weather.main?.temp}°C</h1>
          <h2>{weather.name}</h2>

          <div className='details'>
            <div className='col'>
              <img src='./Assets/humidity.png' alt='Humidity' style={{ padding: '20px', width: '90px' }} />
              <div className='number'>
                <p className='humidity'>{weather.main?.humidity}%</p>
                <p>Humidity</p>
              </div>
            </div>

            <div className='col'>
              <img src='./Assets/wind.png' alt='Wind Speed' style={{  padding: '20px', width: '90px' }}  />
              <div className='number'>
                <p className='wind'>{weather.wind?.speed}km/h</p>
                <p>Wind Speed</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
