export default function SeatLayout({ selectedSeats, bookedSeats, onToggleSeat }) {
  const seatRows = ["A", "B", "C", "D", "E", "F"];
  const seatsPerRow = 8;

  const seats = seatRows.flatMap((row) =>
    Array.from({ length: seatsPerRow }, (_, index) => `${row}${index + 1}`)
  );

  const bookedSet = new Set(bookedSeats || []);

  return (
    <div className="seat-layout">
      {seats.map((seat) => {
        const isSelected = selectedSeats.includes(seat);
        const isBooked = bookedSet.has(seat);
        return (
          <button
            key={seat}
            type="button"
            className={`seat ${isSelected ? "selected" : ""} ${
              isBooked ? "booked" : ""
            }`.trim()}
            onClick={() => onToggleSeat(seat)}
            disabled={isBooked}
          >
            {seat}
          </button>
        );
      })}
    </div>
  );
}
