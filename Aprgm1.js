import express from "express";
const app=express();

app.use(express.json());

let bookings=[
     { id: 1, name: "Alice", email: "alice@example.com", event: "Synergia 2025" },
     { id: 2, name: "Bob", email: "bob@example.com", event: "Synergia 2025" },
     { id: 3, name: "Aman", email: "aman@example.com", event: "Synergia 2025" },
     { id: 4, name: "Bhavith", email: "bhavith@example.com", event: "Synergia 2025" }
]

app.get("/bookings", (req, res) => {
  res.json(bookings);
});

app.get("/bookings/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const booking = bookings.find(b => b.id === id);

  if (!booking) {
    return res.status(404).json({ message: "Booking not found" });
  }

  res.json(booking);
});

app.post("/bookings", (req, res) => {
  const { name, email, event } = req.body;

  if (!name || !email || !event) {
    return res.status(400).json({ message: "All fields are required" });
  }

  const newBooking = {
    id: bookings.length ? bookings[bookings.length - 1].id + 1 : 1,
    name,
    email,
    event
  };

  bookings.push(newBooking);
  res.status(201).json({
    message: "Booking created successfully",
    booking: newBooking
  });
});


app.put("/bookings/:id", (req, res) => {
    const id = parseInt(req.params.id); 
    const updatedData = req.body;

    const bookingIndex = bookings.findIndex(s => s.id === id);

    if (bookingIndex === -1) {
        return res.status(404).json({ message: "booking not found" });
    }

    bookings[bookingIndex] = {
        ...bookings[bookingIndex],
        ...updatedData,
    };

    res.json({
        message: "booking updated successfully",
        booking: bookings[bookingIndex],
    });
});

app.delete("/bookings/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = bookings.findIndex(b => b.id === id);

  if (index === -1) {
    return res.status(404).json({ message: "Booking not found" });
  }

  const deletedBooking = bookings.splice(index, 1);
  res.json({
    message: "Booking cancelled successfully",
    booking: deletedBooking[0]
  });
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(` server running at port http://localhost:${PORT}`);
});