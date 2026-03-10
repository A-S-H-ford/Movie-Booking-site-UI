import { useState } from 'react';
import { Armchair } from 'lucide-react';

interface Seat {
  id: string;
  row: string;
  number: number;
  type: 'regular' | 'premium' | 'vip';
  status: 'available' | 'selected' | 'booked';
}

interface SeatSelectionProps {
  onSeatsChange: (seats: Seat[]) => void;
}

const SEAT_PRICES = {
  regular: 10,
  premium: 15,
  vip: 25,
};

export function SeatSelection({ onSeatsChange }: SeatSelectionProps) {
  const [seats, setSeats] = useState<Seat[]>(() => {
    const rows = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
    const seatsPerRow = 12;
    const allSeats: Seat[] = [];

    rows.forEach((row, rowIndex) => {
      for (let i = 1; i <= seatsPerRow; i++) {
        let type: 'regular' | 'premium' | 'vip' = 'regular';
        if (rowIndex <= 1) type = 'vip';
        else if (rowIndex <= 3) type = 'premium';

        const isBooked = Math.random() > 0.7;
        allSeats.push({
          id: `${row}${i}`,
          row,
          number: i,
          type,
          status: isBooked ? 'booked' : 'available',
        });
      }
    });

    return allSeats;
  });

  const toggleSeat = (seatId: string) => {
    const updatedSeats = seats.map((seat) => {
      if (seat.id === seatId && seat.status !== 'booked') {
        return {
          ...seat,
          status: seat.status === 'selected' ? 'available' : 'selected',
        } as Seat;
      }
      return seat;
    });
    setSeats(updatedSeats);
    onSeatsChange(updatedSeats.filter((s) => s.status === 'selected'));
  };

  const getSeatColor = (seat: Seat) => {
    if (seat.status === 'booked') return 'bg-gray-300 cursor-not-allowed';
    if (seat.status === 'selected') {
      if (seat.type === 'vip') return 'bg-purple-600 text-white';
      if (seat.type === 'premium') return 'bg-blue-600 text-white';
      return 'bg-green-600 text-white';
    }
    if (seat.type === 'vip') return 'bg-purple-100 hover:bg-purple-200 text-purple-700';
    if (seat.type === 'premium') return 'bg-blue-100 hover:bg-blue-200 text-blue-700';
    return 'bg-gray-100 hover:bg-gray-200 text-gray-700';
  };

  const rows = Array.from(new Set(seats.map((s) => s.row)));

  return (
    <div className="space-y-6">
      <div className="bg-gray-200 rounded-lg p-2 text-center text-sm font-semibold text-gray-700 mb-8">
        SCREEN
      </div>

      <div className="flex flex-col gap-3 items-center">
        {rows.map((row) => (
          <div key={row} className="flex items-center gap-2">
            <span className="w-6 text-sm font-semibold text-gray-600">{row}</span>
            <div className="flex gap-2">
              {seats
                .filter((s) => s.row === row)
                .map((seat) => (
                  <button
                    key={seat.id}
                    onClick={() => toggleSeat(seat.id)}
                    disabled={seat.status === 'booked'}
                    className={`w-8 h-8 rounded-t-lg flex items-center justify-center text-xs font-medium transition-all ${getSeatColor(
                      seat
                    )}`}
                    title={`${seat.id} - ${seat.type.toUpperCase()} - $${SEAT_PRICES[seat.type]}`}
                  >
                    <Armchair className="w-4 h-4" />
                  </button>
                ))}
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-6 justify-center pt-6 border-t">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-gray-100 rounded-t-lg flex items-center justify-center">
            <Armchair className="w-3 h-3 text-gray-700" />
          </div>
          <span className="text-sm text-gray-600">Regular ($10)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-blue-100 rounded-t-lg flex items-center justify-center">
            <Armchair className="w-3 h-3 text-blue-700" />
          </div>
          <span className="text-sm text-gray-600">Premium ($15)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-purple-100 rounded-t-lg flex items-center justify-center">
            <Armchair className="w-3 h-3 text-purple-700" />
          </div>
          <span className="text-sm text-gray-600">VIP ($25)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-green-600 rounded-t-lg flex items-center justify-center">
            <Armchair className="w-3 h-3 text-white" />
          </div>
          <span className="text-sm text-gray-600">Selected</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-gray-300 rounded-t-lg flex items-center justify-center">
            <Armchair className="w-3 h-3 text-gray-500" />
          </div>
          <span className="text-sm text-gray-600">Booked</span>
        </div>
      </div>
    </div>
  );
}
