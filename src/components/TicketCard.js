export default function TicketCard({ booking }) {
  return (
    <section className="ticket-card">
      <h3>Movie: {booking.movieName}</h3>
      <p>District: {booking.district}</p>
      <p>Theater: {booking.theater}</p>
      <p>Show Time: {booking.showTime}</p>
      <p>Seats: {booking.seats.join(", ")}</p>
      <p>Total: Rs. {booking.amount}</p>
      <p>Date: {booking.date}</p>
      <p>Booking ID: {booking.id}</p>
    </section>
  );
}
