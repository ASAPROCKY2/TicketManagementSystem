import db from "./db";
import {
  UsersTable,
  VenuesTable,
  EventsTable,
  BookingsTable,
  PaymentsTable,
  CustomerSupportTicketsTable,
} from "./schema";

async function seed() {
  console.log("🌱 Seeding database started...");

  // Insert Users
  await db.insert(UsersTable).values([
    {
      firstName: "Admin",
      lastName: "User",
      email: "admin@example.com",
      password: "hashedpassword1",
      role: "admin",
      isVerified: true,
    },
    {
      firstName: "John",
      lastName: "Doe",
      email: "john@example.com",
      password: "hashedpassword2",
      role: "user",
      isVerified: true,
    },
    {
      firstName: "Jane",
      lastName: "Smith",
      email: "jane@example.com",
      password: "hashedpassword3",
      role: "user",
      isVerified: false,
    },
  ]);

  // Insert Venues
  await db.insert(VenuesTable).values([
    {
      name: "Kasarani Stadium",
      address: "Nairobi, Kenya",
      capacity: 60000,
      contactNumber: "0712345678",
    },
    {
      name: "KICC Grounds",
      address: "Kenyatta Ave, Nairobi",
      capacity: 10000,
      contactNumber: "0722334455",
    },
  ]);

  // Insert Events
  await db.insert(EventsTable).values([
    {
      title: "Afrobeat Music Concert",
      description: "A thrilling night of Afrobeat performances.",
      category: "Music",
      eventDate: new Date("2025-09-15T18:00:00Z"),
      startTime: new Date("2025-09-15T18:30:00Z"),
      endTime: new Date("2025-09-15T23:59:00Z"),
      ticketPrice: "50.00",
      totalTickets: 5000,
      availableTickets: 5000,
      venueID: 1,
    },
    {
      title: "Tech Expo 2025",
      description: "Exhibition showcasing cutting-edge technology.",
      category: "Technology",
      eventDate: new Date("2025-10-20T09:00:00Z"),
      startTime: new Date("2025-10-20T09:00:00Z"),
      endTime: new Date("2025-10-20T17:00:00Z"),
      ticketPrice: "20.00",
      totalTickets: 2000,
      availableTickets: 2000,
      venueID: 2,
    },
  ]);

  // Insert Bookings
  await db.insert(BookingsTable).values([
    {
      userID: 2, // John Doe
      eventID: 1, // Afrobeat Concert
      numberOfTickets: 2,
      totalAmount: "100.00",
      bookingStatus: "Confirmed",
    },
    {
      userID: 3, // Jane Smith
      eventID: 2, // Tech Expo
      numberOfTickets: 1,
      totalAmount: "20.00",
      bookingStatus: "Confirmed",
    },
  ]);

  // Insert Payments
  await db.insert(PaymentsTable).values([
    {
      bookingID: 1,
      userID: 2,
      amount: "100.00",
      paymentMethod: "Credit Card",
      paymentStatus: "Completed",
    },
    {
      bookingID: 2,
      userID: 3,
      amount: "20.00",
      paymentMethod: "M-Pesa",
      paymentStatus: "Completed",
    },
  ]);

  // Insert Support Tickets
  await db.insert(CustomerSupportTicketsTable).values([
    {
      userID: 2,
      email: "john@example.com",
      subject: "Issue with ticket download",
      description: "I booked 2 tickets but only received one QR code.",
      status: "Open",
    },
    {
      userID: 3,
      email: "jane@example.com",
      subject: "Payment confirmation delay",
      description: "My payment via M-Pesa took 2 hours to confirm.",
      status: "Resolved",
    },
  ]);

  console.log("✅ Seeding database completed successfully.");
  process.exit(0); // success
}

seed().catch((error) => {
  console.error("❌ Seeding failed:", error);
  process.exit(1); // error
});
