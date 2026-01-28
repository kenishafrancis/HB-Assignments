function Confirmation() {
  const data = JSON.parse(localStorage.getItem("booking"));

  const bookingId = Math.floor(100000 + Math.random() * 900000);

  return (
    <div style={{ padding: 20 }}>
      <h2>Seat Booked Successfully 🎉</h2>

      <p><b>Booking ID:</b> {bookingId}</p>
      <p><b>Name:</b> {data?.name}</p>
      <p><b>Email:</b> {data?.email}</p>
      <p><b>Mobile:</b> {data?.mobile}</p>
    </div>
  );
}

export default Confirmation;
