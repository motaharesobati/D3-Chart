import { useEffect, useState } from 'react';
import './App.css';
import Chart from './Chart';
function App() {
  const [chartData , setchartData] = useState([]);
  useEffect(() => {
    fetch('/data.json')
  .then((Response) => Response.json())
  .then((data) => setchartData(data))
  },[])
  return (
    <div>
      {chartData.map((chart,index) => {
        return(
        <div key={index} style={{marginBottom: '50px'}}>
          <Chart title={chart.title} data={chart.data} />
        </div>
        )
      })}
    </div>
  );
}

export default App;
