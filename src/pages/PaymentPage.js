import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Layout from "../components/layout";
import { createBooking } from "../api/movieApi";

export default function PaymentPage() {
  const navigate = useNavigate();
  const { state } = useLocation();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  if (!state?.movie || !state?.seats?.length) {
    return (
      <Layout>
        <div className="container">
          <p>Payment details missing. Please reselect your show and seats.</p>
        </div>
      </Layout>
    );
  }

  const payNow = async () => {
    setLoading(true);
    setError("");

    try {
      const data = await createBooking({
        movieId: state.movie.id,
        theater: state.theater,
        showTime: state.showTime,
        seats: state.seats,
        amount: state.amount,
      });

      navigate(`/ticket/${data.id}`);
    } catch (apiError) {
      setError(apiError?.response?.data?.message || "Payment failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <div className="container payment-wrap">
        <h2 className="page-title">Payment</h2>
        <div className="summary-card">
          <p>Movie: {state.movie.name}</p>
          <p>Theater: {state.theater}</p>
          <p>Show: {state.showTime}</p>
          <p>Seats: {state.seats.join(", ")}</p>
          <p>Total: Rs. {state.amount}</p>
          {error ? <p className="error-text">{error}</p> : null}
        </div>
        <button className="primary-btn pay-btn" type="button" onClick={payNow} disabled={loading}>
          {loading ? "Processing..." : `Pay Rs. ${state.amount}`}
        </button>
      </div>
    </Layout>
  );
}
