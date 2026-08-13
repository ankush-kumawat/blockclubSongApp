import React, { useState, useContext } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Heart,
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Music2,
  Search,
  Shuffle,
  Volume2,
  Radio,
  Trash2,
  Disc,
  Flame,
  Zap,
  Repeat,
} from "lucide-react";
import { authContextData } from "../context/AuthContext";
import { SongDataContext } from "../context/SongContext";

const Favroutie = () => {
  const { user } = useContext(authContextData);
  const {
    favorites = [],
    toggleFavorite,
    currentTrack,
    isPlaying,
    handlePlayTrack,
    handleNextTrack,
    handlePrevTrack,
    currentTime,
    duration,
    handleSeek,
  } = useContext(SongDataContext);

  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState("grid"); 

  const filteredSongs = favorites.filter(
    (song) =>
      song.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      song.artist?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handlePlayAll = () => {
    if (filteredSongs.length === 0) return;

    const isCurrentTrackInFavs = filteredSongs.some(
      (s) => s.id === currentTrack?.id
    );

    if (isCurrentTrackInFavs && currentTrack) {
      handlePlayTrack(currentTrack);
    } else {
      handlePlayTrack(filteredSongs[0]);
    }
  };

  const onNext = () => {
    if (handleNextTrack) {
      handleNextTrack();
    } else if (filteredSongs.length > 0) {
      const currentIndex = filteredSongs.findIndex((s) => s.id === currentTrack?.id);
      const nextIndex = (currentIndex + 1) % filteredSongs.length;
      handlePlayTrack(filteredSongs[nextIndex]);
    }
  };

  const onPrev = () => {
    if (handlePrevTrack) {
      handlePrevTrack();
    } else if (filteredSongs.length > 0) {
      const currentIndex = filteredSongs.findIndex((s) => s.id === currentTrack?.id);
      const prevIndex = (currentIndex - 1 + filteredSongs.length) % filteredSongs.length;
      handlePlayTrack(filteredSongs[prevIndex]);
    }
  };

  const formatTime = (seconds) => {
    if (isNaN(seconds)) return "0:00";
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
  };

  return (
    <div className="min-h-screen bg-[#030305] text-white font-sans p-4 sm:p-10 pb-64 relative overflow-hidden selection:bg-amber-400 selection:text-black">
      
      <motion.div
        animate={{
          opacity: [0.2, 0.35, 0.2],
          scale: [1, 1.2, 1],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[-5%] left-[-10%] w-[650px] h-[650px] bg-rose-600/15 rounded-full blur-[180px] pointer-events-none"
      />
      <motion.div
        animate={{
          opacity: [0.15, 0.3, 0.15],
          scale: [1.1, 1, 1.1],
        }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[30%] right-[-10%] w-[650px] h-[650px] bg-amber-500/15 rounded-full blur-[180px] pointer-events-none"
      />

      <div className="max-w-7xl mx-auto space-y-10 relative z-10">
        
        <div className="relative rounded-[36px] overflow-hidden bg-gradient-to-r from-rose-950/30 via-[#120a1c] to-black/80 border border-amber-500/30 p-6 sm:p-10 backdrop-blur-3xl shadow-2xl flex flex-col md:flex-row items-center justify-between gap-8 group">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-rose-500/10 via-transparent to-transparent opacity-60 pointer-events-none" />

          <div className="space-y-4 max-w-xl relative z-10 text-center md:text-left flex-1 order-2 md:order-1">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-[10px] font-black bg-rose-500/20 text-rose-300 border border-rose-500/40 uppercase tracking-widest backdrop-blur-md">
              <Flame className="w-3 h-3 text-rose-400 animate-bounce" /> Private Underground Vault
            </span>

            <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tight leading-none">
              Liked <span className="text-amber-400">Tracks</span>
            </h1>

            <p className="text-xs sm:text-sm text-white/60 leading-relaxed font-medium">
              Tailored heavy-bass music stash owned by <span className="text-amber-400 font-bold underline decoration-rose-500">{user?.name || "DJ Producer"}</span>. Real-time synced with club speakers.
            </p>

            <div className="pt-2 flex flex-wrap items-center justify-center md:justify-start gap-4">
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                onClick={handlePlayAll}
                disabled={filteredSongs.length === 0}
                className="px-8 py-4 rounded-2xl bg-amber-400 text-black font-black text-xs flex items-center gap-3 shadow-[0_0_25px_rgba(245,158,11,0.5)] transition-all hover:bg-amber-300 disabled:opacity-40 uppercase tracking-wider cursor-pointer"
              >
                {isPlaying && favorites.some((s) => s.id === currentTrack?.id) ? (
                  <>
                    <Pause className="w-4 h-4 fill-current" /> PAUSE VAULT
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4 fill-current" /> SHUFFLE & PLAY ALL
                  </>
                )}
              </motion.button>

              <div className="flex items-center gap-2 bg-[#0b0c10] px-4 py-3 rounded-2xl border border-amber-500/20">
                <span className="text-xs font-mono font-bold text-amber-400">
                  {favorites.length} SAVED BEATS
                </span>
              </div>
            </div>
          </div>

          <div className="relative order-1 md:order-2 flex-shrink-0 group z-10">
            <div className="absolute -inset-2 bg-gradient-to-r from-rose-500 to-amber-500 rounded-full blur-xl opacity-30 group-hover:opacity-60 transition duration-700"></div>
            
            <div className="relative w-44 h-44 sm:w-52 sm:h-52 rounded-3xl bg-black p-2 border border-amber-500/40 flex items-center justify-center shadow-2xl">
              <div
                className={`w-full h-full rounded-full bg-[radial-gradient(circle,_#1e1b4b_10%,_#09090b_70%,_#000000_100%)] border border-amber-500/20 flex items-center justify-center relative overflow-hidden ${
                  isPlaying ? "animate-[spin_8s_linear_infinite]" : ""
                }`}
              >
                <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-amber-400 to-rose-600 p-1 flex items-center justify-center shadow-inner">
                  <div className="w-full h-full rounded-full bg-black flex items-center justify-center">
                    <Disc className="w-7 h-7 text-amber-400" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="relative w-full sm:w-96">
            <Search className="w-4 h-4 text-amber-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search title, producer or bars..."
              className="w-full bg-[#0b0c10]/60 border border-amber-500/30 focus:border-amber-400 rounded-2xl py-3 pl-11 pr-4 text-xs text-white placeholder-white/40 focus:outline-none backdrop-blur-xl transition-all shadow-inner"
            />
          </div>

          <div className="flex items-center gap-2 bg-[#0b0c10]/60 border border-amber-500/20 p-1.5 rounded-2xl backdrop-blur-xl">
            <button
              onClick={() => setViewMode("grid")}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-black uppercase tracking-wider transition-all cursor-pointer ${
                viewMode === "grid"
                  ? "bg-amber-400 text-black shadow-[0_0_15px_rgba(245,158,11,0.4)]"
                  : "text-white/60 hover:text-white"
              }`}
            >
              Grid View
            </button>
            <button
              onClick={() => setViewMode("list")}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-black uppercase tracking-wider transition-all cursor-pointer ${
                viewMode === "list"
                  ? "bg-amber-400 text-black shadow-[0_0_15px_rgba(245,158,11,0.4)]"
                  : "text-white/60 hover:text-white"
              }`}
            >
              Compact List
            </button>
          </div>
        </div>

        {filteredSongs.length > 0 ? (
          viewMode === "grid" ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {filteredSongs.map((song, index) => {
                const isCurrent = currentTrack?.id === song.id;

                return (
                  <motion.div
                    key={song.id}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{ duration: 0.2, delay: index * 0.03 }}
                    onClick={() => handlePlayTrack(song)}
                    className={`group relative bg-[#0b0c10]/70 border rounded-[28px] p-3.5 transition-all duration-300 cursor-pointer flex flex-col justify-between backdrop-blur-xl ${
                      isCurrent
                        ? "border-amber-400 bg-amber-950/20 shadow-[0_0_30px_rgba(245,158,11,0.3)]"
                        : "border-amber-500/10 hover:border-amber-500/40 hover:bg-[#10121a]"
                    }`}
                  >
                    <div>
                      <div className="relative aspect-square rounded-2xl overflow-hidden mb-3.5 bg-black shadow-lg">
                        <img
                          src={song.cover}
                          alt={song.title}
                          className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
                        />

                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleFavorite(song);
                          }}
                          className="absolute top-2.5 right-2.5 z-10 p-2 rounded-full bg-rose-600 text-white hover:scale-110 transition shadow-md"
                        >
                          <Heart className="w-3.5 h-3.5 fill-white" />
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
                        {song.title}
                      </h4>
                      <p className="text-[10px] text-white/40 truncate mt-1 font-mono uppercase">
                        {song.artist || "DJ Producer"}
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-amber-500/10 flex items-center justify-between text-[10px] text-white/40 font-mono">
                      <span>{song.album || "Single"}</span>
                      <span className="text-amber-400/80">{song.duration || "3:30"}</span>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          ) : (
            <div className="bg-[#0b0c10]/70 border border-amber-500/20 rounded-[32px] p-4 backdrop-blur-2xl space-y-2">
              {filteredSongs.map((song, index) => {
                const isCurrent = currentTrack?.id === song.id;

                return (
                  <div
                    key={song.id}
                    onClick={() => handlePlayTrack(song)}
                    className={`flex items-center justify-between p-3.5 rounded-2xl border transition-all cursor-pointer ${
                      isCurrent
                        ? "bg-amber-950/30 border-amber-400 text-amber-300 shadow-[0_0_20px_rgba(245,158,11,0.2)]"
                        : "bg-black/40 border-amber-500/10 hover:bg-[#10121a] hover:border-amber-500/30"
                    }`}
                  >
                    <div className="flex items-center gap-4 min-w-0">
                      <span className="text-xs font-mono text-amber-400/60 w-5">
                        {index + 1}
                      </span>
                      <img
                        src={song.cover}
                        alt={song.title}
                        className="w-12 h-12 rounded-xl object-cover border border-amber-500/20"
                      />
                      <div className="truncate">
                        <h4 className="text-xs font-bold truncate text-white">
                          {song.title}
                        </h4>
                        <p className="text-[10px] text-white/40 font-mono uppercase truncate">
                          {song.artist || "DJ Producer"}
                        </p>
                      </div>
                    </div>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleFavorite(song);
                      }}
                      className="p-2 text-rose-500 hover:scale-110 transition bg-rose-500/10 rounded-xl border border-rose-500/20"
                      title="Remove from Vault"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                );
              })}
            </div>
          )
        ) : (
          <div className="py-24 text-center space-y-4 bg-[#0b0c10]/40 rounded-[32px] border border-amber-500/10">
            <Music2 className="w-12 h-12 text-amber-500/30 mx-auto animate-pulse" />
            <p className="text-xs font-mono tracking-widest text-white/50 uppercase">
              No liked tracks found in your underground vault.
            </p>
          </div>
        )}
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
                  className="p-1.5 rounded-full transition hidden md:block text-rose-600"
                >
                  <Heart className="w-4 h-4 fill-rose-600" />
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
                    onClick={onPrev}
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
                    onClick={onNext}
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

export default Favroutie;