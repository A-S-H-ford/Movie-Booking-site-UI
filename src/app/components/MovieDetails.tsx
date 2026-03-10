import { useState, useEffect } from 'react';
import { Star, Clock, Calendar, MapPin, ArrowLeft } from 'lucide-react';
import { SeatSelection } from './SeatSelection';
import { Button } from './ui/button';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface Seat {
  id: string;
  row: string;
  number: number;
  type: 'regular' | 'premium' | 'vip';
  status: 'available' | 'selected' | 'booked';
}

interface Movie {
  id: number;
  title: string;
  genre: string;
  duration: string;
  rating: number;
  image: string;
  description: string;
  cast: string[];
  director: string;
  releaseDate: string;
  showtime: string;
}

interface MovieDetailsProps {
  movie: Movie;
  onBack: () => void;
}

const THEATERS = ['Cineplex Downtown', 'AMC Theater', 'Galaxy Cinema', 'Star Movies'];
const TIMES = ['10:00 AM', '1:00 PM', '4:00 PM', '7:00 PM', '10:00 PM'];
const DATES = ['Feb 26', 'Feb 27', 'Feb 28', 'Mar 1', 'Mar 2'];

const SEAT_PRICES = {
  regular: 10,
  premium: 15,
  vip: 25,
};

export function MovieDetails({ movie, onBack }: MovieDetailsProps) {
  const [selectedDate, setSelectedDate] = useState(DATES[0]);
  const [selectedTime, setSelectedTime] = useState(TIMES[0]);
  const [selectedTheater, setSelectedTheater] = useState(THEATERS[0]);
  const [selectedSeats, setSelectedSeats] = useState<Seat[]>([]);
  const [step, setStep] = useState<'details' | 'booking' | 'confirmation'>('details');
  const [movieInfoVisible, setMovieInfoVisible] = useState(false);
  const [showtimesVisible, setShowtimesVisible] = useState(false);

  useEffect(() => {
    const timer2 = setTimeout(() => setMovieInfoVisible(true), 300);
    const timer3 = setTimeout(() => setShowtimesVisible(true), 600);
    return () => {
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, []);

  const totalPrice = selectedSeats.reduce((sum, seat) => sum + SEAT_PRICES[seat.type], 0);

  const handleBooking = () => {
    if (selectedSeats.length === 0) {
      alert('Please select at least one seat');
      return;
    }
    setStep('confirmation');
  };

  if (step === 'confirmation') {
    return (
      <div className="min-h-screen bg-black">
        <div className="max-w-4xl mx-auto px-4 py-8">
          <div className="bg-black border-2 border-[#D4AF37] rounded-lg shadow-lg p-8">
            <div className="text-center mb-8">
              <div className="w-20 h-20 bg-[#D4AF37]/20 border-2 border-[#D4AF37] rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-10 h-10 text-[#D4AF37]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h2 className="text-3xl font-bold text-[#D4AF37] mb-2">Booking Confirmed!</h2>
              <p className="text-gray-400">Your tickets have been booked successfully in my site</p>
            </div>

            <div className="border-t border-b border-[#D4AF37]/30 py-6 space-y-4">
              <div className="flex justify-between">
                <span className="text-gray-400">Movie</span>
                <span className="font-semibold text-white">{movie.title}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Theater</span>
                <span className="font-semibold text-white">{selectedTheater}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Date & Time</span>
                <span className="font-semibold text-white">{selectedDate} at {selectedTime}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Seats</span>
                <span className="font-semibold text-white">{selectedSeats.map(s => s.id).join(', ')}</span>
              </div>
              <div className="flex justify-between text-lg font-bold pt-4 border-t border-[#D4AF37]/30">
                <span className="text-white">Total Amount</span>
                <span className="text-[#D4AF37]">${totalPrice.toFixed(2)}</span>
              </div>
            </div>

            <div className="mt-8 space-y-3">
              <Button onClick={onBack} className="w-full bg-[#D4AF37] hover:bg-[#B8860B] text-black font-semibold">
                Back to Home
              </Button>
              <p className="text-center text-sm text-gray-400">
                A confirmation email has been sent to your email address
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (step === 'booking') {
    return (
      <div className="min-h-screen bg-black">
        <div className="max-w-6xl mx-auto px-4 py-8">
          <Button
            onClick={() => setStep('details')}
            variant="ghost"
            className="mb-6 text-[#D4AF37] hover:text-[#FFD700] hover:bg-[#D4AF37]/10"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Details
          </Button>

          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <div className="bg-black border-2 border-[#D4AF37] rounded-lg shadow-md p-6 mb-6">
                <h2 className="text-2xl font-bold mb-6 text-[#D4AF37]">Select Date & Time</h2>
                
                <div className="mb-6">
                  <label className="block text-sm font-medium mb-3 text-white">Select Date</label>
                  <div className="flex gap-2 flex-wrap">
                    {DATES.map((date) => (
                      <button
                        key={date}
                        onClick={() => setSelectedDate(date)}
                        className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                          selectedDate === date
                            ? 'bg-[#D4AF37] text-black'
                            : 'bg-black border border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37]/20'
                        }`}
                      >
                        {date}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mb-6">
                  <label className="block text-sm font-medium mb-3 text-white">Select Theater</label>
                  <div className="space-y-2">
                    {THEATERS.map((theater) => (
                      <button
                        key={theater}
                        onClick={() => setSelectedTheater(theater)}
                        className={`w-full px-4 py-3 rounded-lg font-medium text-left transition-colors ${
                          selectedTheater === theater
                            ? 'bg-[#D4AF37] text-black'
                            : 'bg-black border border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37]/20'
                        }`}
                      >
                        {theater}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-3 text-white">Select Showtime</label>
                  <div className="flex gap-2 flex-wrap">
                    {TIMES.map((time) => (
                      <button
                        key={time}
                        onClick={() => setSelectedTime(time)}
                        className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                          selectedTime === time
                            ? 'bg-[#D4AF37] text-black'
                            : 'bg-black border border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37]/20'
                        }`}
                      >
                        {time}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="bg-black border-2 border-[#D4AF37] rounded-lg shadow-md p-6">
                <h2 className="text-2xl font-bold mb-6 text-[#D4AF37]">Select Seats</h2>
                <SeatSelection onSeatsChange={setSelectedSeats} />
              </div>
            </div>

            <div>
              <div className="bg-black border-2 border-[#D4AF37] rounded-lg shadow-md p-6 sticky top-4">
                <h3 className="text-xl font-bold mb-4 text-[#D4AF37]">Booking Summary</h3>
                <div className="aspect-[2/3] mb-4 rounded-lg overflow-hidden border border-[#D4AF37]/30">
                  <ImageWithFallback
                    src={movie.image}
                    alt={movie.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h4 className="font-bold text-lg mb-4 text-white">{movie.title}</h4>
                
                <div className="space-y-3 text-sm mb-6">
                  <div className="flex items-center gap-2 text-gray-400">
                    <Calendar className="w-4 h-4 text-[#D4AF37]" />
                    <span>{selectedDate} at {selectedTime}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-400">
                    <MapPin className="w-4 h-4 text-[#D4AF37]" />
                    <span>{selectedTheater}</span>
                  </div>
                </div>

                {selectedSeats.length > 0 && (
                  <div className="border-t border-[#D4AF37]/30 pt-4 space-y-2 mb-4">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-400">Seats</span>
                      <span className="font-medium text-white">{selectedSeats.map(s => s.id).join(', ')}</span>
                    </div>
                    {Object.entries(
                      selectedSeats.reduce((acc, seat) => {
                        acc[seat.type] = (acc[seat.type] || 0) + 1;
                        return acc;
                      }, {} as Record<string, number>)
                    ).map(([type, count]) => (
                      <div key={type} className="flex justify-between text-sm">
                        <span className="text-gray-400">{count}x {type.charAt(0).toUpperCase() + type.slice(1)}</span>
                        <span className="font-medium text-white">${(SEAT_PRICES[type as keyof typeof SEAT_PRICES] * count).toFixed(2)}</span>
                      </div>
                    ))}
                  </div>
                )}

                <div className="border-t border-[#D4AF37]/30 pt-4 mb-6">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-lg text-white">Total</span>
                    <span className="font-bold text-2xl text-[#D4AF37]">${totalPrice.toFixed(2)}</span>
                  </div>
                </div>

                <Button
                  onClick={handleBooking}
                  disabled={selectedSeats.length === 0}
                  className="w-full bg-[#D4AF37] hover:bg-[#B8860B] text-black font-semibold disabled:bg-gray-700 disabled:text-gray-500 disabled:cursor-not-allowed"
                >
                  Confirm Booking
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black">
      <div className="relative h-[500px] bg-gradient-to-r from-black to-gray-900">
        <ImageWithFallback
          src={movie.image}
          alt={movie.title}
          className="absolute inset-0 w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
        
        <div className="relative max-w-6xl mx-auto px-4 h-full flex items-end pb-12">
          <Button
            onClick={onBack}
            variant="ghost"
            className="absolute top-8 left-4 text-[#D4AF37] hover:bg-[#D4AF37]/20 border border-[#D4AF37]"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>

          <div className="flex gap-8 items-end">
            <div className="w-64 rounded-lg overflow-hidden shadow-2xl hidden md:block border-2 border-[#D4AF37]">
              <ImageWithFallback
                src={movie.image}
                alt={movie.title}
                className="w-full h-auto"
              />
            </div>
            <div className="flex-1 text-white">
              <h1 className="text-5xl font-bold mb-4 text-[#D4AF37]">{movie.title}</h1>
              <div className="flex items-center gap-6 mb-4">
                <div className="flex items-center gap-2">
                  <Star className="w-5 h-5 fill-[#D4AF37] text-[#D4AF37]" />
                  <span className="text-xl font-semibold text-white">{movie.rating}/10</span>
                </div>
                <div className="flex items-center gap-2 text-white">
                  <Clock className="w-5 h-5 text-[#D4AF37]" />
                  <span>{movie.duration}</span>
                </div>
                <span className="px-3 py-1 bg-[#D4AF37]/20 border border-[#D4AF37] rounded-full text-sm text-[#D4AF37]">{movie.genre}</span>
              </div>
              <p className="text-gray-300 text-lg max-w-2xl">{movie.description}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className={`grid md:grid-cols-2 gap-8 mb-12 transition-all duration-700 ease-out ${
          movieInfoVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
        }`}>
          <div className="bg-black border-2 border-[#D4AF37] rounded-lg shadow-md p-6">
            <h2 className="text-2xl font-bold mb-4 text-[#D4AF37]">Movie Information</h2>
            <div className="space-y-3">
              <div>
                <span className="text-gray-400">Director:</span>
                <span className="ml-2 font-medium text-white">{movie.director}</span>
              </div>
              <div>
                <span className="text-gray-400">Release Date:</span>
                <span className="ml-2 font-medium text-white">{movie.releaseDate}</span>
              </div>
              <div>
                <span className="text-gray-400">Genre:</span>
                <span className="ml-2 font-medium text-white">{movie.genre}</span>
              </div>
              <div>
                <span className="text-gray-400">Cast:</span>
                <div className="mt-2 flex flex-wrap gap-2">
                  {movie.cast.map((actor, index) => (
                    <span key={index} className="px-3 py-1 bg-black border border-[#D4AF37] text-[#D4AF37] rounded-full text-sm">
                      {actor}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className={`bg-black border-2 border-[#D4AF37] rounded-lg shadow-md p-6 transition-all duration-700 ease-out ${
            showtimesVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
          }`}>
            <h2 className="text-2xl font-bold mb-4 text-[#D4AF37]">Available Showtimes</h2>
            <div className="space-y-4">
              {DATES.slice(0, 3).map((date) => (
                <div key={date}>
                  <div className="font-medium text-white mb-2">{date}</div>
                  <div className="flex flex-wrap gap-2">
                    {TIMES.slice(0, 4).map((time) => (
                      <button
                        key={time}
                        className="px-4 py-2 bg-black border border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-black rounded-lg text-sm font-medium transition-colors"
                      >
                        {time}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="text-center">
          <Button
            onClick={() => setStep('booking')}
            className="bg-[#D4AF37] hover:bg-[#B8860B] text-black font-semibold px-12 py-6 text-lg"
          >
            Book Tickets
          </Button>
        </div>
      </div>
    </div>
  );
}