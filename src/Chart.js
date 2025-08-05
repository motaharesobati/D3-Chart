import * as d3 from 'd3';
import { useEffect,useRef } from 'react';
const Chart = ({title, data}) => {
    const svgRef = useRef();

    useEffect(() => {
      // تنظیمات اولیه D3
      const width = 600;
      const height = 400;
      const svg = d3.select(svgRef.current)
        .attr("width", width)
        .attr("height", height)
        .style("border", "1px solid black");
  
      const xScale = d3.scaleLinear()
        .domain([d3.min(data, d => d[0]), d3.max(data, d => d[0])])
        .range([50, width - 50]);
  
      const yScale = d3.scaleLinear()
        .domain([d3.min(data, d => (Array.isArray(d[1]) ? Math.min(...d[1]) : d[1])), 
                  d3.max(data, d => (Array.isArray(d[1]) ? Math.max(...d[1]) : d[1]))])
        .range([height - 50, 50]);
  
      const line = d3.line()
        .x(d => xScale(d[0]))
        .y(d => yScale(d[1]));
  
      svg.selectAll("*").remove();
  
      svg.append("text")
        .attr("x", width / 2)
        .attr("y", 30)
        .attr("text-anchor", "middle")
        .attr("font-size", "16px")
        .text(title);
  
      // رسم نمودار تک‌سری یا چندسری
      if (Array.isArray(data[0][1])) {
        const series1 = data.map(d => [d[0], d[1][0]]);
        const series2 = data.map(d => [d[0], d[1][1]]);
        const series3 = data.map(d => [d[0], d[1][2]]);
  
        svg.append("path")
          .datum(series1)
          .attr("fill", "none")
          .attr("stroke", "blue")
          .attr("stroke-width", 2)
          .attr("d", line);
  
        svg.append("path")
          .datum(series2)
          .attr("fill", "none")
          .attr("stroke", "green")
          .attr("stroke-width", 2)
          .attr("d", line);
  
        svg.append("path")
          .datum(series3)
          .attr("fill", "none")
          .attr("stroke", "red")
          .attr("stroke-width", 2)
          .attr("d", line);
      } else {
        const singleSeries = data.filter(d => d[1] !== null);
  
        svg.append("path")
          .datum(singleSeries)
          .attr("fill", "none")
          .attr("stroke", "black")
          .attr("stroke-width", 2)
          .attr("d", line);
      }
    }, [data, title]);
  
    return <svg ref={svgRef}></svg>;
}
export default Chart;