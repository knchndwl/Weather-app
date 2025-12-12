export default function WeatherCard({ data }: { data: any }) {
  return (
    <div className="mt-10 p-6 bg-white/10 backdrop-blur-md rounded-2xl shadow-lg text-center w-80">
      <h2 className="text-2xl font-bold">{data.name}</h2>
      <p className="text-5xl font-semibold mt-2">
        {Math.round(data.main.temp)}°C
      </p>

      <p className="text-lg capitalize mt-2">{data.weather[0].description}</p>

      <div className="mt-4 flex justify-around text-sm">
        <p>Humidity: {data.main.humidity}%</p>
        <p>Wind: {data.wind.speed} km/h</p>
      </div>
    </div>
  );
}
