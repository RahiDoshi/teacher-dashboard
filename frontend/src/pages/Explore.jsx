import React, { useState, useMemo, useCallback } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import { Sliders, Info } from 'lucide-react';
import './Explore.css';

// Compute the Probability Density Function for the Normal Distribution
const normalPDF = (x, mean, stdDev) => {
  const exponent = -0.5 * Math.pow((x - mean) / stdDev, 2);
  return (1 / (stdDev * Math.sqrt(2 * Math.PI))) * Math.exp(exponent);
};

// Extracted as a standalone component to avoid re-creation on every render
const ChartTooltip = React.memo(({ active, payload }) => {
  if (active && payload && payload.length) {
    return (
      <div className="chart-tooltip glass-panel">
        <p>x = <strong>{payload[0].payload.x}</strong></p>
        <p>P(x) = <strong>{payload[0].value.toFixed(4)}</strong></p>
      </div>
    );
  }
  return null;
});

const Explore = () => {
  const [mean, setMean] = useState(0);
  const [stdDev, setStdDev] = useState(1);

  // Generate chart data points — memoized to avoid recalculation on unrelated re-renders
  const chartData = useMemo(() => {
    const points = [];
    const rangeStart = -10;
    const rangeEnd = 10;
    const step = 0.1;

    for (let x = rangeStart; x <= rangeEnd; x += step) {
      points.push({
        x: parseFloat(x.toFixed(2)),
        y: parseFloat(normalPDF(x, mean, stdDev).toFixed(6)),
      });
    }
    return points;
  }, [mean, stdDev]);

  // Memoize the max Y value for axis scaling
  const maxY = useMemo(() => {
    return Math.max(...chartData.map(p => p.y)) * 1.15;
  }, [chartData]);

  // Stable callback refs for slider handlers
  const handleMeanChange = useCallback((e) => setMean(parseFloat(e.target.value)), []);
  const handleStdDevChange = useCallback((e) => setStdDev(parseFloat(e.target.value)), []);

  return (
    <div className="explore-page">
      <div className="page-header">
        <div>
          <h1>Explorable Explanation</h1>
          <p>Interactive Normal Distribution (Gaussian Curve)</p>
        </div>
      </div>

      {/* Controls */}
      <div className="controls-section glass-panel">
        <div className="controls-header">
          <Sliders size={20} />
          <h3>Adjust Parameters</h3>
        </div>

        <div className="sliders-grid">
          <div className="slider-group">
            <label htmlFor="mean-slider">
              Mean (μ) = <span className="slider-value">{mean.toFixed(1)}</span>
            </label>
            <input
              id="mean-slider"
              type="range"
              min="-5"
              max="5"
              step="0.1"
              value={mean}
              onChange={handleMeanChange}
              className="custom-slider"
            />
            <div className="slider-range">
              <span>-5</span>
              <span>0</span>
              <span>5</span>
            </div>
          </div>

          <div className="slider-group">
            <label htmlFor="stddev-slider">
              Standard Deviation (σ) = <span className="slider-value">{stdDev.toFixed(1)}</span>
            </label>
            <input
              id="stddev-slider"
              type="range"
              min="0.2"
              max="4"
              step="0.1"
              value={stdDev}
              onChange={handleStdDevChange}
              className="custom-slider"
            />
            <div className="slider-range">
              <span>0.2</span>
              <span>2.1</span>
              <span>4.0</span>
            </div>
          </div>
        </div>
      </div>

      {/* Chart */}
      <div className="chart-section glass-panel">
        <ResponsiveContainer width="100%" height={400}>
          <AreaChart data={chartData} margin={{ top: 10, right: 30, left: 10, bottom: 10 }}>
            <defs>
              <linearGradient id="colorGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#6c63ff" stopOpacity={0.6} />
                <stop offset="95%" stopColor="#6c63ff" stopOpacity={0.05} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
            <XAxis
              dataKey="x"
              stroke="#5c5c70"
              fontSize={12}
              tickFormatter={(val) => val % 1 === 0 ? val : ''}
            />
            <YAxis
              stroke="#5c5c70"
              fontSize={12}
              domain={[0, maxY]}
              tickFormatter={(val) => val.toFixed(2)}
            />
            <Tooltip content={<ChartTooltip />} />
            <ReferenceLine x={mean} stroke="#6c63ff" strokeDasharray="5 5" label={{ value: `μ=${mean}`, position: 'top', fill: '#6c63ff', fontSize: 12 }} />
            <Area
              type="monotone"
              dataKey="y"
              stroke="#6c63ff"
              strokeWidth={2}
              fill="url(#colorGradient)"
              animationDuration={300}
              isAnimationActive={true}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Explanation */}
      <div className="explanation-section glass-panel">
        <div className="explanation-header">
          <Info size={20} />
          <h3>Understanding the Normal Distribution</h3>
        </div>

        <div className="explanation-grid">
          <div className="explanation-card">
            <h4>What is the Mean (μ)?</h4>
            <p>
              The <strong>mean</strong> is the center of the distribution — the value where the peak of the
              bell curve sits. It represents the <em>average</em> or <em>expected value</em> of the data.
              Dragging the μ slider left or right shifts the entire curve along the x-axis without
              changing its shape.
            </p>
          </div>

          <div className="explanation-card">
            <h4>What is Standard Deviation (σ)?</h4>
            <p>
              The <strong>standard deviation</strong> measures how <em>spread out</em> the data is from the mean.
              A small σ produces a tall, narrow curve (data is tightly clustered around the mean),
              while a large σ produces a short, wide curve (data is more dispersed). About 68% of
              values fall within ±1σ of the mean, and 95% within ±2σ.
            </p>
          </div>

          <div className="explanation-card full-width">
            <h4>How to Build Intuition</h4>
            <p>
              Try setting σ = 0.5 and notice how sharp and peaked the curve becomes — this represents
              highly consistent data (like test scores in a class where everyone performs similarly).
              Now increase σ to 3.0 and watch the curve flatten — this represents high variability.
              Shift μ to see how changing the average repositions everything. In education, understanding
              these parameters helps teachers interpret whether a class's performance is uniform or
              widely varied.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Explore;
