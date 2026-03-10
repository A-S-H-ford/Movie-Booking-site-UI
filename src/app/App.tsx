import { useState, useEffect } from 'react';
import { Search, User, Menu, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { MovieCard } from './components/MovieCard';
import { MovieDetails } from './components/MovieDetails';
import { Button } from './components/ui/button';
import { ImageWithFallback } from './components/figma/ImageWithFallback';
import { PopcornBucketLogo } from './components/PopcornBucketLogo';
import { SplashScreen } from './components/SplashScreen';
import { SignInPortal } from './components/SignInPortal';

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
  step?: 'details' | 'booking';
}

const MOVIES: Movie[] = [
  {
    id: 1,
    title: 'Neon Uprising',
    genre: 'Action',
    duration: '2h 15m',
    rating: 8.5,
    image: 'https://de9o6n2ujz7l.cloudfront.net/cache/54/64/5464ba43ca29e61ee3c3ef3d8b056cc9.jpg',
    description: 'In a dystopian future, a group of rebels fights against an oppressive regime using advanced technology and guerrilla tactics. The fate of humanity hangs in the balance.',
    cast: ['John Matthews', 'Sarah Chen', 'Marcus Rodriguez', 'Emma Wilson'],
    director: 'James Cameron Jr.',
    releaseDate: 'February 15, 2026',
    showtime: '10:00 AM, 1:00 PM, 4:00 PM, 7:00 PM',
  },
  {
    id: 2,
    title: 'Cosmic Gateway',
    genre: 'Sci-Fi',
    duration: '2h 30m',
    rating: 9.2,
    image: 'https://media.istockphoto.com/id/692243858/photo/exoplanet-in-deep-space.jpg?s=612x612&w=0&k=20&c=KQ7B3RI8_D3qeD06RtE7IuEyiDHnLGDg-Hqp8Fe8PXU=',
    description: 'A team of astronauts discovers a mysterious portal that leads to parallel universes. As they explore these alternate realities, they uncover secrets that challenge everything they know.',
    cast: ['David Park', 'Lisa Anderson', 'Robert Kim', 'Jennifer Torres'],
    director: 'Christopher Nolan',
    releaseDate: 'January 20, 2026',
    showtime: '10:00 AM, 1:00 PM, 4:00 PM, 7:00 PM',
  },
  {
    id: 3,
    title: 'Midnight Shadows',
    genre: 'Horror,Thriller',
    duration: '1h 45m',
    rating: 8.8,
    image: 'https://static0.cbrimages.com/wordpress/wp-content/uploads/2023/01/bloodborne-chalice-dungeon.jpg?w=1600&h=900&fit=crop',
    description: 'A family moves into an old mansion, only to discover it harbors dark secrets and malevolent spirits. They must uncover the truth before it\'s too late.',
    cast: ['Emily Watson', 'Michael Brown', 'Sophia Lee', 'Daniel White'],
    director: 'Jordan Peele',
    releaseDate: 'October 13, 2025',
    showtime: '10:00 AM, 1:00 PM, 4:00 PM, 7:00 PM',
  },
  {
    id: 4,
    title: 'Laugh Out Loud',
    genre: 'Comedy',
    duration: '1h 55m',
    rating: 8.0,
    image: 'https://harpersbazaaruk.cdnds.net/16/07/4000x2000/landscape-1455798138-friends-reunion.jpg',
    description: 'Three friends embark on a wild road trip that leads to unexpected adventures and hilarious mishaps. A feel-good comedy about friendship and living life to the fullest.',
    cast: ['Kevin Hart', 'Amy Schumer', 'Ryan Reynolds', 'Tiffany Haddish'],
    director: 'Judd Apatow',
    releaseDate: 'March 5, 2026',
    showtime: '10:00 AM, 1:00 PM, 4:00 PM, 7:00 PM',
  },
  {
    id: 5,
    title: 'Beyond The Horizon',
    genre: 'Adventure',
    duration: '2h 25m',
    rating: 8.7,
    image: 'https://www.shutterstock.com/image-photo/adventure-movie-scene-600nw-2593000705.jpg',
    description: 'An epic journey across uncharted territories in search of a legendary artifact. Along the way, the heroes face dangerous creatures and forge unlikely alliances.',
    cast: ['Chris Pratt', 'Zoe Saldana', 'Tom Holland', 'Brie Larson'],
    director: 'Steven Spielberg',
    releaseDate: 'January 10, 2026',
    showtime: '10:00 AM, 1:00 PM, 4:00 PM, 7:00 PM',
  },
  {
    id: 6,
    title: 'Monster Hunter',
    genre: 'Adventure,Action',
    duration: '2h 15m',
    rating: 9.7,
    image: 'https://wallpapers.com/images/featured/monster-hunter-pictures-v4rmdgsa8hefxvod.jpg',
    description: 'An epic journey across uncharted territories to hunter and survive in a brave new world where the strongest survive.',
    cast: ['Chris Pratt', 'Zoe Saldana', 'Tom Holland', 'Brie Larson'],
    director: 'Steven Spielberg',
    releaseDate: 'January 10, 2026', 
    showtime: '10:00 AM, 1:00 PM, 4:00 PM, 7:00 PM',
  },
  {
    id: 7,
    title: 'Wolfcreek',
    genre: 'Horror',
    duration: '1h 45m',
    rating: 7.9,
    image: 'https://img.freepik.com/free-photo/cinematic-style-view-haunted-house-with-spooky-aesthetic_23-2151663766.jpg?semt=ais_rp_50_assets&w=740&q=80',
    description: 'A wholesome family trip to a lake cabin turns into a nightmare when the family begin to notice strange things happening around the lake.',
    cast: ['Jude Law', 'Emma Watson'],
    director: 'Steven Spielberg',
    releaseDate: 'January 20, 2026', 
    showtime: '12:00 PM, 3:00 PM, 6:00 PM, 9:00 PM',
  },
  {
  id: 8,
  title: 'Shadow Protocol',
  genre: 'Action',
  duration: '2h 05m',
  rating: 8,
  image: 'https://i0.wp.com/nobadmovie.com/wp-content/uploads/2025/05/missionimpossibleghostprotocol_wallpaper001.jpg?fit=1620%2C911&ssl=1',
  description: 'A rogue intelligence agent uncovers a secret global network controlling world events and must race against time to expose the truth.',
  cast: ['Tom Cruise', 'Jeremy Renner'],
  director: 'Christopher Nolan',
  releaseDate: 'March 14, 2026',
  showtime: '10:00 AM, 1:00 PM, 4:00 PM, 7:00 PM',
  },
  {
  id: 9,
  title: 'The Last Lighthouse',
  genre: 'Drama',
  duration: '1h 52m',
  rating: 7,
  image: 'https://freerangestock.com/sample/68190/lighthouse-on-cliff-overlooking-ocean.jpg',
  description: 'A lonely lighthouse keeper discovers a mysterious message in a bottle that changes his life and reconnects him with the world.',
  cast: ['Matthew McConaughey', 'Florence Pugh', 'Oscar Isaac', 'Saoirse Ronan'],
  director: 'Denis Villeneuve',
  releaseDate: 'April 22, 2026',
  showtime: '10:00 AM, 1:00 PM, 4:00 PM, 7:00 PM',
  },
  { 
  id: 10,
  title: 'Galactic Drift',
  genre: 'Sci-Fi',
  duration: '2h 18m',
  rating: 9,
  image: 'https://thumbs.dreamstime.com/b/sleek-spaceship-futuristic-design-dual-blue-exhaust-trails-flies-deep-space-approaches-massive-swirling-393837136.jpg',
  description: 'A group of space explorers must navigate a collapsing galaxy while uncovering an ancient alien technology that could save humanity.',
  cast: ['Ryan Gosling', 'Zendaya', 'Pedro Pascal', 'Millie Bobby Brown'],
  director: 'James Cameron',
  releaseDate: 'July 3, 2026',
  showtime: '10:00 AM, 1:00 PM, 4:00 PM, 7:00 PM',
  },
  {
  id: 11,
  title: 'Crimson Heist',
  genre: 'Thriller',
  duration: '1h 58m',
  rating: 8,
  image: 'https://static0.srcdn.com/wordpress/wp-content/uploads/2024/04/oceans12.jpg',
  description: 'A master thief assembles an unlikely team to steal a priceless artifact from the most secure museum in the world.',
  cast: ['George Clooney', 'Brad Pitt', 'Matt Damon'],
  director: 'David Fincher',
  releaseDate: 'September 19, 2026',
  showtime: '10:00 AM, 1:00 PM, 4:00 PM, 7:00 PM',
}
];

export default function App() {
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [currentCarouselIndex, setCurrentCarouselIndex] = useState(0);
  const [selectedGenre, setSelectedGenre] = useState<string | null>(null);
  const [showSplash, setShowSplash] = useState(() => {
    // Clear any existing visit data to force show splash screen
    localStorage.removeItem('lastVisit');
    console.log('Splash screen forced to show');
    return true;
  });
  const [signInPortalOpen, setSignInPortalOpen] = useState(false);

  // Auto-rotate carousel every 10 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentCarouselIndex((prevIndex) => (prevIndex + 1) % MOVIES.length);
    }, 10000);

    return () => clearInterval(interval);
  }, []);

  const filteredMovies = MOVIES.filter((movie) => {
    const matchesSearch = movie.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      movie.genre.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesGenre = !selectedGenre || movie.genre.toLowerCase().includes(selectedGenre.toLowerCase());
    return matchesSearch && matchesGenre;
  });

  const featuredMovie = MOVIES[currentCarouselIndex];

  const handlePrevSlide = () => {
    setCurrentCarouselIndex((prevIndex) => 
      prevIndex === 0 ? MOVIES.length - 1 : prevIndex - 1
    );
  };

  const handleNextSlide = () => {
    setCurrentCarouselIndex((prevIndex) => (prevIndex + 1) % MOVIES.length);
  };

  if (selectedMovie) {
    return (
      <MovieDetails
        movie={selectedMovie}
        onBack={() => setSelectedMovie(null)}
      />
    );
  }

  if (showSplash) {
    return <SplashScreen onFinish={() => setShowSplash(false)} />;
  }

  return (
    <div className="min-h-screen rounded-[0px] bg-[#000000]">
      {/* Header */}
      <header className="bg-black shadow-lg sticky top-0 z-50 border-b border-[#D4AF37]">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <PopcornBucketLogo className="w-8 h-8 text-[#D4AF37]" />
              <span className="text-2xl font-bold text-[#D4AF37]">Blockstar</span>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-8">
              <a href="#" className="text-[#D4AF37] hover:text-[#FFD700] font-medium transition-colors">Movies</a>
              <a href="#" className="text-[#D4AF37] hover:text-[#FFD700] font-medium transition-colors">Theaters</a>
              <a href="#" className="text-[#D4AF37] hover:text-[#FFD700] font-medium transition-colors">Events</a>
              <a href="#" className="text-[#D4AF37] hover:text-[#FFD700] font-medium transition-colors">Offers</a>
            </nav>

            <div className="hidden md:flex items-center gap-4">
              <Button 
                variant="ghost" 
                className="flex items-center gap-2 text-[#D4AF37] hover:text-[#FFD700] hover:bg-[#D4AF37]/10"
                onClick={() => setSignInPortalOpen(true)}
              >
                <User className="w-5 h-5" />
                <span>Sign In</span>
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-[#D4AF37]"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden mt-4 pb-4 border-t border-[#D4AF37]/30 pt-4">
              <nav className="flex flex-col gap-3">
                <a href="#" className="text-[#D4AF37] hover:text-[#FFD700] font-medium py-2 transition-colors">Movies</a>
                <a href="#" className="text-[#D4AF37] hover:text-[#FFD700] font-medium py-2 transition-colors">Theaters</a>
                <a href="#" className="text-[#D4AF37] hover:text-[#FFD700] font-medium py-2 transition-colors">Events</a>
                <a href="#" className="text-[#D4AF37] hover:text-[#FFD700] font-medium py-2 transition-colors">Offers</a>
                <Button 
                  variant="ghost" 
                  className="flex items-center gap-2 justify-start text-[#D4AF37] hover:text-[#FFD700] hover:bg-[#D4AF37]/10"
                  onClick={() => setSignInPortalOpen(true)}
                >
                  <User className="w-5 h-5" />
                  <span>Sign In</span>
                </Button>
              </nav>
            </div>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative h-[600px] bg-gradient-to-r from-black to-gray-900">
        <div 
          key={featuredMovie.id}
          onClick={() => setSelectedMovie({...featuredMovie, step: 'booking'})}
          className="absolute inset-0 w-full h-full cursor-pointer transition-transform hover:scale-105 duration-300"
        >
          <ImageWithFallback
            src={featuredMovie.image}
            alt={featuredMovie.title}
            className="w-full h-full object-cover opacity-40"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent" />
        
        {/* Carousel Navigation Arrows */}
        <button
          onClick={handlePrevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-10 bg-[#D4AF37]/20 hover:bg-[#D4AF37]/30 backdrop-blur-sm text-[#D4AF37] p-3 rounded-full transition-all"
          aria-label="Previous slide"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <button
          onClick={handleNextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-10 bg-[#D4AF37]/20 hover:bg-[#D4AF37]/30 backdrop-blur-sm text-[#D4AF37] p-3 rounded-full transition-all"
          aria-label="Next slide"
        >
          <ChevronRight className="w-6 h-6" />
        </button>

        {/* Carousel Indicators */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex gap-2">
          {MOVIES.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentCarouselIndex(index)}
              className={`w-2 h-2 rounded-full transition-all ${
                index === currentCarouselIndex
                  ? 'bg-[#D4AF37] w-8'
                  : 'bg-[#D4AF37]/50 hover:bg-[#D4AF37]/75'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 h-full flex flex-col justify-center">
          <div className="max-w-2xl">
            <span className="inline-block px-3 py-1 bg-[#D4AF37] text-black text-sm font-semibold rounded-full mb-4">
              NOW SHOWING
            </span>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">{featuredMovie.title}</h1>
            <p className="text-xl text-gray-200 mb-6">{featuredMovie.description}</p>
            <div className="flex items-center gap-6 mb-8">
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 bg-[#D4AF37]/20 backdrop-blur-sm text-[#D4AF37] rounded-full text-sm border border-[#D4AF37]/30">{featuredMovie.genre}</span>
                <span className="text-[#D4AF37]">{featuredMovie.duration}</span>
              </div>
            </div>
            <Button
              onClick={() => setSelectedMovie(featuredMovie)}
              className="bg-[#D4AF37] hover:bg-[#B8860B] text-black font-semibold px-8 py-6 text-lg transition-colors"
            >
              View Timings
            </Button>
          </div>
        </div>
      </section>

      {/* Search Section */}
      <section className="max-w-7xl mx-auto px-4 py-8">
        <div className="relative max-w-2xl mx-auto">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-[#D4AF37] w-5 h-5" />
          <input
            type="text"
            placeholder="Search for movies, genres..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-4 rounded-lg bg-black border-2 border-[#D4AF37] text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#D4AF37] focus:border-transparent"
          />
        </div>
      </section>

      {/* Now Showing */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <div className="flex items-center mb-8">
          <h2 className="text-3xl font-bold text-[#D4AF37]">Now Showing</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredMovies.map((movie) => (
            <MovieCard
              key={movie.id}
              {...movie}
              onClick={() => setSelectedMovie(movie)}
            />
          ))}
        </div>

        {filteredMovies.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-400 text-lg">No movies found matching your search.</p>
          </div>
        )}
      </section>

      {/* Categories */}
      <section className="bg-black py-12 mt-12 border-t border-[#D4AF37]/30">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="font-bold mb-8 text-[#D4AF37] text-[30px]">Browse by Genre</h2>
          <div className="flex flex-wrap gap-4">
            {/* All button */}
            <button
              onClick={() => setSelectedGenre(null)}
              className={`px-8 py-4 rounded-lg font-medium transition-all border-2 ${
                selectedGenre === null
                  ? 'bg-[#D4AF37] text-black border-[#D4AF37]'
                  : 'bg-black text-[#D4AF37] border-[#D4AF37] hover:bg-[#D4AF37] hover:text-black'
              }`}
            >
              All
            </button>
            
            {/* Sci-fi with cyan hover */}
            <button
              onClick={() => setSelectedGenre('Sci-Fi')}
              className={`px-8 py-4 rounded-lg font-medium transition-all border-2 ${
                selectedGenre === 'Sci-Fi'
                  ? 'bg-[#00CED1] text-black border-[#00CED1]'
                  : 'bg-black text-[#D4AF37] border-[#D4AF37] hover:bg-[#00CED1] hover:text-black hover:border-[#00CED1]'
              }`}
            >
              Sci-Fi
            </button>
            
            {/* Thriller with red hover */}
            <button
              onClick={() => setSelectedGenre('Thriller')}
              className={`px-8 py-4 rounded-lg font-medium transition-all border-2 ${
                selectedGenre === 'Thriller'
                  ? 'bg-[#DC143C] text-white border-[#DC143C]'
                  : 'bg-black text-[#D4AF37] border-[#D4AF37] hover:bg-[#DC143C] hover:text-white hover:border-[#DC143C]'
              }`}
            >
              Thriller
            </button>
            
            {/* Drama with purple hover */}
            <button
              onClick={() => setSelectedGenre('Drama')}
              className={`px-8 py-4 rounded-lg font-medium transition-all border-2 ${
                selectedGenre === 'Drama'
                  ? 'bg-[#9370DB] text-white border-[#9370DB]'
                  : 'bg-black text-[#D4AF37] border-[#D4AF37] hover:bg-[#9370DB] hover:text-white hover:border-[#9370DB]'
              }`}
            >
              Drama
            </button>
            
            {/* Action with orange hover */}
            <button
              onClick={() => setSelectedGenre('Action')}
              className={`px-8 py-4 rounded-lg font-medium transition-all border-2 ${
                selectedGenre === 'Action'
                  ? 'bg-[#FF8C00] text-black border-[#FF8C00]'
                  : 'bg-black text-[#D4AF37] border-[#D4AF37] hover:bg-[#FF8C00] hover:text-black hover:border-[#FF8C00]'
              }`}
            >
              Action
            </button>
            
            {/* Horror with dark red hover */}
            <button
              onClick={() => setSelectedGenre('Horror')}
              className={`px-8 py-4 rounded-lg font-medium transition-all border-2 ${
                selectedGenre === 'Horror'
                  ? 'bg-[#8B0000] text-white border-[#8B0000]'
                  : 'bg-black text-[#D4AF37] border-[#D4AF37] hover:bg-[#8B0000] hover:text-white hover:border-[#8B0000]'
              }`}
            >
              Horror
            </button>
            
            {/* Comedy with yellow hover */}
            <button
              onClick={() => setSelectedGenre('Comedy')}
              className={`px-8 py-4 rounded-lg font-medium transition-all border-2 ${
                selectedGenre === 'Comedy'
                  ? 'bg-[#FFD700] text-black border-[#FFD700]'
                  : 'bg-black text-[#D4AF37] border-[#D4AF37] hover:bg-[#FFD700] hover:text-black hover:border-[#FFD700]'
              }`}
            >
              Comedy
            </button>
            
            {/* Adventure with green hover */}
            <button
              onClick={() => setSelectedGenre('Adventure')}
              className={`px-8 py-4 rounded-lg font-medium transition-all border-2 ${
                selectedGenre === 'Adventure'
                  ? 'bg-[#32CD32] text-black border-[#32CD32]'
                  : 'bg-black text-[#D4AF37] border-[#D4AF37] hover:bg-[#32CD32] hover:text-black hover:border-[#32CD32]'
              }`}
            >
              Adventure
            </button>
          </div>
          
          {/* Active filter indicator */}
          {selectedGenre && (
            <div className="mt-6 flex items-center gap-2">
              <span className="text-gray-400">Showing:</span>
              <span className="px-4 py-2 bg-[#D4AF37]/20 text-[#D4AF37] rounded-full border border-[#D4AF37]/30">
                {selectedGenre} movies
              </span>
              <button
                onClick={() => setSelectedGenre(null)}
                className="text-gray-400 hover:text-[#D4AF37] underline text-sm"
              >
                Clear filter
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white py-12 mt-12 border-t border-[#D4AF37]/30">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <PopcornBucketLogo className="w-8 h-8 text-[#D4AF37]" />
                <span className="text-2xl font-bold text-[#D4AF37]">Blockstar</span>
              </div>
              <p className="text-gray-400">Your ultimate destination for booking movie tickets online.</p>
            </div>
            <div>
              <h3 className="font-semibold mb-4 text-[#D4AF37]">Quick Links</h3>
              <ul className="space-y-2">
                <li><a href="#" className="hover:text-[#D4AF37] text-gray-400 transition-colors">Now Showing</a></li>
                <li><a href="#" className="hover:text-[#D4AF37] text-gray-400 transition-colors">Coming Soon</a></li>
                <li><a href="#" className="hover:text-[#D4AF37] text-gray-400 transition-colors">Theaters</a></li>
                <li><a href="#" className="hover:text-[#D4AF37] text-gray-400 transition-colors">Events</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4 text-[#D4AF37]">Support</h3>
              <ul className="space-y-2">
                <li><a href="#" className="hover:text-[#D4AF37] text-gray-400 transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-[#D4AF37] text-gray-400 transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-[#D4AF37] text-gray-400 transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-[#D4AF37] text-gray-400 transition-colors">Contact Us</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4 text-[#D4AF37]">Newsletter</h3>
              <p className="mb-4 text-gray-400">Subscribe to get updates on new releases and offers.</p>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Your email"
                  className="flex-1 px-4 py-2 rounded bg-black border-2 border-[#D4AF37] text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                />
                <Button className="bg-[#D4AF37] hover:bg-[#B8860B] text-black font-semibold">
                  Subscribe
                </Button>
              </div>
            </div>
          </div>
          <div className="border-t border-[#D4AF37]/30 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2026 Blockstar. All rights reserved.</p>
          </div>
        </div>
      </footer>
      
      {/* Sign In Portal */}
      <SignInPortal 
        isOpen={signInPortalOpen}
        onClose={() => setSignInPortalOpen(false)}
      />
    </div>
  );
}