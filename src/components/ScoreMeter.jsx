const ScoreMeter = ({ value, className = "" }) => {
  const deg = 180 * (value / 100);
  return (
    <div className={`score-meter ${className}`}>
      <span className="bar" style={{ transform: `rotate(${deg}deg)` }}></span>
      <h2 className="result">{value}%</h2>
    </div>
  );
};

export default ScoreMeter;
