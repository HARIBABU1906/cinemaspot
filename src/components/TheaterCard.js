export default function TheaterCard({ theater, onPickTime }) {
  return (
    <div className="theater-card">
      <h4>{theater.name}</h4>
      <div className="time-row">
        {theater.times.map((time) => (
          <button
            key={`${theater.name}-${time}`}
            className="time-btn"
            onClick={() => onPickTime(theater.name, time)}
          >
            {time}
          </button>
        ))}
      </div>
    </div>
  );
}
