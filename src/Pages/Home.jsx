import React, { useContext, useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Loader2,
  Heart,
  Music,
  Flame,
  Volume2,
  Sparkles,
  Radio,
  Disc,
  Mic2,
  Headphones,
  Sliders,
  Repeat,
  Shuffle,
  ShieldAlert,
  Zap,
} from "lucide-react";
import { SongDataContext } from "../context/SongContext";

const Home = () => {
  const {
    songs: apiSongs,
    favorites = [],
    toggleFavorite,
    currentTrack,
    isPlaying,
    loading,
    currentTime,
    duration,
    searchSongs,
    handlePlayTrack,
    handleSeek,
  } = useContext(SongDataContext);

  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [combinedSongs, setCombinedSongs] = useState([]);
  const [isLikedBottom, setIsLikedBottom] = useState(false);

  const categories = [
    { name: "Trap & Bass", query: "Trap Music Hindi" },
    { name: "Underground Hip-Hop", query: "Indian Underground Rap" },
    { name: "DJ Club Mix", query: "DJ Remix Dance Club" },
    { name: "Drift Phonk", query: "Phonk Music" },
    { name: "Late Night Bars", query: "Divine Krantina" },
  ];

  useEffect(() => {
    const artistSongs = JSON.parse(localStorage.getItem("artist_songs")) || [];
    const publishedArtistSongs = artistSongs.filter((s) => s.status === "Published");
    setCombinedSongs([...publishedArtistSongs, ...apiSongs]);
  }, [apiSongs]);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (query.trim()) {
        searchSongs(query);
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [query]);

  useEffect(() => {
    if (currentTrack) {
      const liked = favorites.some((f) => f.id === currentTrack.id);
      setIsLikedBottom(liked);
    }
  }, [currentTrack, favorites]);

  const handleCategoryClick = (category) => {
    setActiveCategory(category.name);
    setQuery("");
    searchSongs(category.query);
  };

  const formatTime = (seconds) => {
    if (isNaN(seconds)) return "0:00";
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
  };

  const handleNextTrack = () => {
    if (!combinedSongs.length) return;
    const currentIndex = combinedSongs.findIndex((t) => t.id === currentTrack?.id);
    const nextIndex = (currentIndex + 1) % combinedSongs.length;
    handlePlayTrack(combinedSongs[nextIndex]);
  };

  const handlePrevTrack = () => {
    if (!combinedSongs.length) return;
    const currentIndex = combinedSongs.findIndex((t) => t.id === currentTrack?.id);
    const prevIndex = (currentIndex - 1 + combinedSongs.length) % combinedSongs.length;
    handlePlayTrack(combinedSongs[prevIndex]);
  };

  const heroTrack = combinedSongs[0] || null;

  return (
    <div className="min-h-screen bg-[#030305] text-white font-sans p-4 sm:p-10 pb-64 relative overflow-hidden selection:bg-amber-400 selection:text-black">
      
      <motion.div
        animate={{
          opacity: [0.2, 0.35, 0.2],
          scale: [1, 1.2, 1],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[-5%] left-[-10%] w-[650px] h-[650px] bg-amber-500/15 rounded-full blur-[180px] pointer-events-none"
      />
      <motion.div
        animate={{
          opacity: [0.15, 0.3, 0.15],
          scale: [1.1, 1, 1.1],
        }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[30%] right-[-10%] w-[650px] h-[650px] bg-purple-600/15 rounded-full blur-[180px] pointer-events-none"
      />

      <div className="max-w-7xl mx-auto space-y-10 relative z-10">
        
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-5 bg-[#0b0c10]/90 p-5 sm:p-6 rounded-[32px] border border-amber-500/20 backdrop-blur-3xl shadow-[0_0_40px_rgba(245,158,11,0.08)]">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-500 to-rose-600 flex items-center justify-center text-black shadow-lg shadow-amber-500/30 font-black">
              <Mic2 className="w-6 h-6 stroke-[2.5]" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-black tracking-wider text-white flex items-center gap-2">
                BLOCK<span className="text-amber-400">CLUB</span>
              </h1>
              <p className="text-[10px] text-amber-400/70 font-mono tracking-widest uppercase">Underground Bass & Heavy Beats</p>
            </div>
          </div>

          <div className="w-full md:w-96 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-amber-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setActiveCategory("All");
              }}
              placeholder="Search bars, producers, albums..."
              className="w-full bg-black/60 border border-amber-500/30 focus:border-amber-400 rounded-2xl py-3 pl-11 pr-10 text-xs text-white placeholder-white/40 focus:outline-none transition-all shadow-inner backdrop-blur-md"
            />
            {loading && (
              <Loader2 className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-amber-400 animate-spin" />
            )}
          </div>
        </div>

        {heroTrack && (
          <div className="relative rounded-[36px] overflow-hidden bg-gradient-to-r from-amber-950/30 via-[#120a1c] to-black/80 border border-amber-500/30 p-6 sm:p-10 backdrop-blur-3xl shadow-2xl flex flex-col md:flex-row items-center justify-between gap-8 group">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-amber-500/10 via-transparent to-transparent opacity-60 pointer-events-none" />

            <div className="space-y-4 max-w-xl relative z-10">
              <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-[10px] font-black bg-amber-500/20 text-amber-300 border border-amber-500/40 uppercase tracking-widest backdrop-blur-md">
                <Flame className="w-3 h-3 text-amber-400 animate-bounce" /> Certified Club Banger
              </span>
              <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-[1.1]">
                {heroTrack.title}
              </h2>
              <p className="text-white/60 text-xs sm:text-sm font-medium leading-relaxed">
                Heavy sub-bass & raw mixing delivered straight from the studio by {heroTrack.artist || "Headliner"}.
              </p>
              <div className="flex items-center gap-4 pt-2">
                <button
                  onClick={() => handlePlayTrack(heroTrack)}
                  className="px-7 py-3.5 rounded-2xl bg-amber-400 text-black font-black text-xs hover:scale-105 active:scale-95 transition flex items-center gap-2 shadow-[0_0_25px_rgba(245,158,11,0.5)] cursor-pointer uppercase tracking-wider"
                >
                  <Play className="w-4 h-4 fill-current" /> Drop The Beat
                </button>
              </div>
            </div>

            <div className="relative z-10 w-48 h-48 sm:w-56 sm:h-56 rounded-3xl overflow-hidden border border-amber-500/40 shadow-[0_0_30px_rgba(245,158,11,0.3)] shrink-0 group">
              <img
                src={heroTrack.cover}
                alt={heroTrack.title}
                className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
              />
              <div className="absolute inset-0 bg-black/40 backdrop-blur-xs opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
                <button
                  onClick={() => handlePlayTrack(heroTrack)}
                  className="w-14 h-14 rounded-full bg-amber-400 text-black flex items-center justify-center shadow-2xl scale-90 group-hover:scale-100 transition"
                >
                  <Play className="w-6 h-6 fill-current ml-0.5" />
                </button>
              </div>
            </div>
          </div>
        )}

        <div className="flex items-center gap-3 overflow-x-auto pb-1 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat.name}
              onClick={() => handleCategoryClick(cat)}
              className={`px-5 py-2.5 rounded-2xl text-xs font-black uppercase tracking-wider whitespace-nowrap transition-all duration-300 cursor-pointer border ${
                activeCategory === cat.name
                  ? "bg-amber-400 text-black border-amber-300 shadow-[0_0_20px_rgba(245,158,11,0.4)] scale-105"
                  : "bg-[#0b0c10]/60 text-white/60 border-amber-500/10 hover:bg-[#0b0c10] hover:text-amber-300"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        <div className="space-y-6">
          <div className="flex items-center justify-between border-b border-amber-500/20 pb-4">
            <h3 className="text-sm font-black text-white tracking-widest uppercase flex items-center gap-2">
              <Zap className="w-4 h-4 text-amber-400" />
              {query ? `Search Beats: "${query}"` : "Underground Catalog"}
            </h3>
            <span className="text-xs text-amber-400 font-mono font-bold bg-[#0b0c10] px-3 py-1 rounded-full border border-amber-500/20">
              {combinedSongs.length} TRACKS
            </span>
          </div>

          {!loading && combinedSongs.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
              {combinedSongs.map((track) => {
                const isCurrent = currentTrack?.id === track.id;
                const isLiked = favorites.some((f) => f.id === track.id);
                const isArtistSong = String(track.id).startsWith("artist_");

                return (
                  <motion.div
                    key={track.id}
                    whileHover={{ y: -8 }}
                    transition={{ duration: 0.2 }}
                    onClick={() => handlePlayTrack(track)}
                    className={`group relative bg-[#0b0c10]/70 border rounded-[28px] p-3.5 transition-all duration-300 cursor-pointer flex flex-col justify-between backdrop-blur-xl ${
                      isCurrent
                        ? "border-amber-400 bg-amber-950/20 shadow-[0_0_30px_rgba(245,158,11,0.3)]"
                        : "border-amber-500/10 hover:border-amber-500/40 hover:bg-[#10121a]"
                    }`}
                  >
                    <div>
                      <div className="relative aspect-square rounded-2xl overflow-hidden mb-3.5 bg-black shadow-lg">
                        <img
                          src={track.cover}
                          alt={track.title}
                          className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
                        />

                        {isArtistSong && (
                          <span className="absolute top-2.5 left-2.5 z-10 px-2 py-0.5 rounded-md text-[9px] font-black bg-rose-600 text-white uppercase tracking-widest shadow-md">
                            EXCLUSIVE
                          </span>
                        )}

                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleFavorite(track);
                          }}
                          className={`absolute top-2.5 right-2.5 z-10 p-2 rounded-full backdrop-blur-xl transition-all ${
                            isLiked
                              ? "bg-rose-600 text-white scale-100"
                              : "bg-black/50 text-white/70 opacity-0 group-hover:opacity-100 hover:text-rose-400"
                          }`}
                        >
                          <Heart className={`w-3.5 h-3.5 ${isLiked ? "fill-white" : ""}`} />
                        </button>

                        <div
                          className={`absolute inset-0 flex items-center justify-center transition-opacity duration-300 ${
                            isCurrent
                              ? "bg-black/50 opacity-100"
                              : "opacity-0 group-hover:opacity-100 bg-black/50 backdrop-blur-[2px]"
                          }`}
                        >
                          <div className="w-12 h-12 rounded-2xl bg-amber-400 text-black flex items-center justify-center shadow-2xl group-hover:scale-110 transition">
                            {isPlaying && isCurrent ? (
                              <Pause className="w-5 h-5 fill-current" />
                            ) : (
                              <Play className="w-5 h-5 fill-current ml-0.5" />
                            )}
                          </div>
                        </div>
                      </div>

                      <h4
                        className={`font-bold text-xs truncate transition-colors ${
                          isCurrent ? "text-amber-400" : "text-white group-hover:text-amber-300"
                        }`}
                      >
                        {track.title}
                      </h4>
                      <p className="text-[10px] text-white/40 truncate mt-1 font-mono uppercase">
                        {track.artist || "DJ Producer"}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          ) : (
            <div className="py-24 text-center space-y-4 bg-[#0b0c10]/40 rounded-[32px] border border-amber-500/10">
              <Music className="w-12 h-12 text-amber-500/30 mx-auto animate-pulse" />
              <p className="text-xs font-mono tracking-widest text-white/50 uppercase">
                {loading ? "Tuning frequencies..." : "No underground records found."}
              </p>
            </div>
          )}
        </div>
      </div>

      <footer className="mt-20 border-t border-amber-500/20 bg-[#05060a]/95 pt-12 pb-28 relative z-20 backdrop-blur-3xl">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-10">
          
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="relative">
                <Disc className={`w-9 h-9 text-amber-400 ${isPlaying ? "animate-spin" : ""}`} />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-2.5 h-2.5 bg-rose-600 rounded-full" />
                </div>
              </div>
              <div>
                <h3 className="text-base font-black tracking-wider text-white">BLOCK<span className="text-amber-400">CLUB</span></h3>
                <p className="text-[9px] font-mono text-amber-400/60 uppercase tracking-widest">Est. 2026 // Sound System</p>
              </div>
            </div>
            <p className="text-xs text-white/50 leading-relaxed">
              The ultimate headquarters for underground hip-hop, heavy 808 sub-bass, and raw DJ nightclub anthems.
            </p>
          </div>

          <div className="space-y-3">
            <h4 className="text-xs font-black uppercase text-amber-400 tracking-widest">Sub-Genres</h4>
            <ul className="space-y-2 text-xs text-white/60 font-medium">
              <li className="hover:text-amber-400 cursor-pointer transition">Boom Bap & Sample Beats</li>
              <li className="hover:text-amber-400 cursor-pointer transition">Atlanta & Chicago Trap</li>
              <li className="hover:text-amber-400 cursor-pointer transition">Phonk & Drift Waves</li>
              <li className="hover:text-amber-400 cursor-pointer transition">Desi Hip-Hop Anthems</li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="text-xs font-black uppercase text-amber-400 tracking-widest">Live Stations</h4>
            <ul className="space-y-2 text-xs text-white/60 font-medium">
              <li className="hover:text-amber-400 cursor-pointer transition flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-ping" /> Club Zero Live Feed
              </li>
              <li className="hover:text-amber-400 cursor-pointer transition">Underground Cypher 24/7</li>
              <li className="hover:text-amber-400 cursor-pointer transition">Producer Showcase Mix</li>
              <li className="hover:text-amber-400 cursor-pointer transition">Late Night Smoke Sessions</li>
            </ul>
          </div>

          
          <div className="space-y-3">
            <h4 className="text-xs font-black uppercase text-amber-400 tracking-widest">Hardware Status</h4>
            <div className="bg-black/60 border border-amber-500/20 p-4 rounded-2xl space-y-2 shadow-inner">
              <div className="flex items-center justify-between text-[10px] font-mono text-white/60">
                <span>MASTER CODEC:</span>
                <span className="text-amber-400 font-bold">FLAC 96kHz</span>
              </div>
              <div className="flex items-center justify-between text-[10px] font-mono text-white/60">
                <span>CLUB RIG:</span>
                <span className="text-rose-500 font-bold">ONLINE</span>
              </div>
              <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden mt-1">
                <div className="bg-gradient-to-r from-amber-400 to-rose-600 h-full w-4/5 animate-pulse" />
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 mt-10 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between text-[11px] text-white/40 font-mono">
          <p>© 2026 BLOCKCLUB AUDIO. All rights reserved across the streets.</p>
          <div className="flex items-center gap-4 mt-2 sm:mt-0">
            <span className="hover:text-amber-400 cursor-pointer">Privacy Protocol</span>
            <span>•</span>
            <span className="hover:text-amber-400 cursor-pointer">Terms of Frequency</span>
          </div>
        </div>
      </footer>

      <AnimatePresence>
        {currentTrack && (
          <motion.div
            initial={{ y: 120, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 120, opacity: 0 }}
            transition={{ type: "spring", stiffness: 280, damping: 25 }}
            className="fixed bottom-5 left-4 right-4 sm:left-1/2 sm:-translate-x-1/2 sm:w-[820px] bg-[#0b0c10]/95 border border-amber-500/40 p-4 px-6 rounded-[36px] z-50 shadow-[0_20px_70px_rgba(245,158,11,0.25)] backdrop-blur-3xl"
          >
            <div className="flex items-center justify-between gap-4">
              
              <div className="flex items-center gap-3.5 w-[30%] min-w-0">
                <div className="relative group shrink-0">
                  <img
                    src={currentTrack.cover}
                    alt={currentTrack.title}
                    className="w-12 h-12 rounded-2xl object-cover border border-amber-500/30 shadow-xl"
                  />
                  {isPlaying && (
                    <div className="absolute inset-0 bg-black/40 rounded-2xl backdrop-blur-xs flex items-center justify-center">
                      <div className="flex items-end gap-0.5 h-3.5">
                        <span className="w-0.5 bg-amber-400 h-full animate-[bounce_0.6s_infinite_100ms] rounded-full" />
                        <span className="w-0.5 bg-rose-600 h-2/3 animate-[bounce_0.8s_infinite_300ms] rounded-full" />
                        <span className="w-0.5 bg-amber-400 h-4/5 animate-[bounce_0.5s_infinite_200ms] rounded-full" />
                      </div>
                    </div>
                  )}
                </div>

                <div className="truncate hidden sm:block">
                  <h5 className="text-xs font-bold truncate text-white">
                    {currentTrack.title}
                  </h5>
                  <p className="text-[10px] text-amber-400/80 truncate mt-0.5 font-mono uppercase">
                    {currentTrack.artist || "Club Mix"}
                  </p>
                </div>

                <button
                  onClick={() => toggleFavorite(currentTrack)}
                  className={`p-1.5 rounded-full transition hidden md:block ${
                    isLikedBottom ? "text-rose-600" : "text-white/40 hover:text-white"
                  }`}
                >
                  <Heart className={`w-4 h-4 ${isLikedBottom ? "fill-rose-600" : ""}`} />
                </button>
              </div>

              <div className="flex flex-col items-center gap-2 flex-1 max-w-sm">
                <div className="flex items-center gap-5">
                  <button
                    onClick={() => {}}
                    className="text-white/30 hover:text-amber-400 transition cursor-pointer hidden sm:block"
                    title="Shuffle"
                  >
                    <Shuffle className="w-3.5 h-3.5" />
                  </button>

                  <button
                    onClick={handlePrevTrack}
                    className="p-1 text-white/70 hover:text-amber-400 transition cursor-pointer"
                    title="Previous Track"
                  >
                    <SkipBack className="w-4 h-4 fill-current" />
                  </button>

                  <motion.button
                    whileTap={{ scale: 0.9 }}
                    onClick={() => handlePlayTrack(currentTrack)}
                    className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-amber-400 to-rose-600 text-black flex items-center justify-center hover:scale-105 transition cursor-pointer shadow-[0_0_20px_rgba(245,158,11,0.5)] font-black"
                  >
                    {isPlaying ? (
                      <Pause className="w-5 h-5 fill-current" />
                    ) : (
                      <Play className="w-5 h-5 fill-current ml-0.5" />
                    )}
                  </motion.button>

                  <button
                    onClick={handleNextTrack}
                    className="p-1 text-white/70 hover:text-amber-400 transition cursor-pointer"
                    title="Next Track"
                  >
                    <SkipForward className="w-4 h-4 fill-current" />
                  </button>

                  <button
                    onClick={() => {}}
                    className="text-white/30 hover:text-amber-400 transition cursor-pointer hidden sm:block"
                    title="Repeat"
                  >
                    <Repeat className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="w-full flex items-center gap-2.5 text-[10px] text-white/40 font-mono">
                  <span className="w-7 text-right">{formatTime(currentTime)}</span>
                  <input
                    type="range"
                    min="0"
                    max={duration || 100}
                    value={currentTime}
                    onChange={(e) => handleSeek(Number(e.target.value))}
                    className="w-full accent-amber-400 cursor-pointer h-1.5 bg-white/10 rounded-lg transition-all"
                  />
                  <span className="w-7">{formatTime(duration)}</span>
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 w-[30%]">
                <div className="hidden md:flex items-center gap-2 bg-amber-500/10 border border-amber-500/30 px-3 py-1.5 rounded-xl">
                  <Volume2 className="w-3.5 h-3.5 text-amber-400" />
                  <span className="text-[10px] text-amber-400 font-mono font-bold">BASS BOOST</span>
                </div>
              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Home;