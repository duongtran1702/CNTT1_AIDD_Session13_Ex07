/** Filter booking list by selected status ('all', 'booked', or 'cancelled'). */
export function filterBookingsByStatus(bookings, statusFilter) {
  if (!Array.isArray(bookings)) return [];
  if (statusFilter === 'all' || !statusFilter) return bookings;
  return bookings.filter((booking) => booking.status === statusFilter);
}
