import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Layout from "../components/layout";
import TicketCard from "../components/TicketCard";
import { fetchBooking } from "../api/movieApi";

export default function TicketPage() {
  const { id } = useParams();
  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadBooking() {
      try {
        const data = await fetchBooking(id);
        setBooking(data);
      } catch (error) {
        setBooking(null);
      } finally {
        setLoading(false);
      }
    }

    loadBooking();
  }, [id]);

  if (loading) {
    return (
      <Layout>
        <div className="container">
          <p>Loading ticket...</p>
        </div>
      </Layout>
    );
  }

  if (!booking?.id) {
    return (
      <Layout>
        <div className="container">
          <p>No ticket found.</p>
          <Link to="/" className="link-btn">
            Back to Home
          </Link>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="container">
        <h2 className="page-title">Ticket Page</h2>
        <TicketCard booking={booking} />
        <Link to="/" className="link-btn">
          Book Another
        </Link>
      </div>
    </Layout>
  );
}
