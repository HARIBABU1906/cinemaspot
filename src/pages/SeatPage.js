import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Layout from "../components/layout";
import SeatLayout from "../components/SeatLayout";
import { fetchBookedSeats } from "../api/movieApi";

const TICKET_PRICE = 250;

export default function SeatPage() {
  const navigate = useNavigate();
  const { state } = useLocation();
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [bookedSeats, setBookedSeats] = useState([]);

  useEffect(() => {
    async function loadBookedSeats() {
      if (!state?.movie || !state?.theater || !state?.showTime) {
        return;
      }

      try {
        const data = await fetchBookedSeats({
          movieId: state.movie.id,
          theater: state.theater,
          showTime: state.showTime,
        });
        setBookedSeats(data.bookedSeats || []);
      } catch (error) {
        setBookedSeats([]);
      }
    }

    loadBookedSeats();
  }, [state]);

  if (!state?.movie || !state?.theater || !state?.showTime) {
    return (
      <Layout>
        <div className="container">
          <p>Show details missing. Please select movie and show time again.</p>
        </div>
      </Layout>
    );
  }

  const onToggleSeat = (seat) => {
    setSelectedSeats((current) =>
      current.includes(seat)
        ? current.filter((item) => item !== seat)
        : [...current, seat]
    );
  };

  const goPayment = () => {
    if (selectedSeats.length === 0) {
      return;
    }
    navigate("/payment", {
      state: {
        movie: state.movie,
        theater: state.theater,
        showTime: state.showTime,
        seats: selectedSeats.sort(),
        amount: selectedSeats.length * TICKET_PRICE,
      },
    });
  };

  return (
    <Layout>
      <div className="container">
        <h2 className="page-title">Select Seats</h2>
        <p className="page-subtitle">
          {state.movie.name} - {state.theater} - {state.showTime}
        </p>
        <SeatLayout
          selectedSeats={selectedSeats}
          bookedSeats={bookedSeats}
          onToggleSeat={onToggleSeat}
        />
        <p className="seat-summary">
          Selected: {selectedSeats.length ? selectedSeats.join(", ") : "None"}
        </p>
        <button
          className="primary-btn"
          type="button"
          onClick={goPayment}
          disabled={selectedSeats.length === 0}
        >
          Continue to Payment (Rs. {selectedSeats.length * TICKET_PRICE})
        </button>
      </div>
    </Layout>
  );
}
