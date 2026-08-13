import React, { useState, useContext, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Music,
  Disc,
  TrendingUp,
  Users,
  DollarSign,
  Play,
  Pause,
  Plus,
  BarChart3,
  Radio,
  Clock,
  Sparkles,
  Trash2,
  CheckCircle2,
  Layers,
} from "lucide-react";
import { authContextData } from "../context/AuthContext";
import UploadModal from "../Pages/UploadModal";

const ArtistDashBord = () => {
  const { user } = useContext(authContextData);
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("overview");
  const [playingTrackId, setPlayingTrackId] = useState(null);
  const [isLive, setIsLive] = useState(false);

  const initialTracks = [
    {
      id: 1,
      title: "Midnight Echoes",
      album: "Single",
      streams: "850,230",
      duration: "03:42",
      releaseDate: "12 Aug 2026",
      status: "Published",
      cover:
        "https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?w=500&q=80",
      audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    },
    {
      id: 2,
      title: "Neon City Lights",
      album: "Cyber Beats EP",
      streams: "420,110",
      duration: "02:58",
      releaseDate: "28 Jul 2026",
      status: "Published",
      cover:
        "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=500&q=80",
      audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    },
  ];

  const [tracks, setTracks] = useState([]);

  useEffect(() => {
    const savedSongs = JSON.parse(localStorage.getItem("artist_songs"));
    if (savedSongs && savedSongs.length > 0) {
      setTracks(savedSongs);
    } else {
      setTracks(initialTracks);
      localStorage.setItem("artist_songs", JSON.stringify(initialTracks));
    }
  }, []);

  const updateTracksStorage = (newTracks) => {
    setTracks(newTracks);
    localStorage.setItem("artist_songs", JSON.stringify(newTracks));
  };

  const handleDeleteTrack = (id) => {
    const filteredTracks = tracks.filter((track) => track.id !== id);
    updateTracksStorage(filteredTracks);
    if (playingTrackId === id) setPlayingTrackId(null);
  };

  const handleSongUploaded = (newTrack) => {
    const updatedList = [newTrack, ...tracks];
    updateTracksStorage(updatedList);
  };

  const displayedTracks = tracks.filter((track) => {
    if (activeTab === "published") return track.status === "Published";
    return true;
  });

  const stats = [
    {
      title: "Total Streams",
      value: "2.4M",
      change: "+14.2%",
      icon: Play,
      color: "from-amber-400 to-amber-600",
    },
    {
      title: "Monthly Listeners",
      value: "184.2K",
      change: "+8.1%",
      icon: Users,
      color: "from-amber-500 to-rose-600",
    },
    {
      title: "Estimated Revenue",
      value: "$4,850",
      change: "+22.5%",
      icon: DollarSign,
      color: "from-rose-500 to-rose-700",
    },
    {
      title: "Total Uploads",
      value: `${tracks.length} Tracks`,
      change: `+${tracks.length} active`,
      icon: Disc,
      color: "from-amber-400 to-rose-500",
    },
  ];

  return (
    <div className="min-h-screen bg-[#030305] text-white font-sans p-4 sm:p-8 relative overflow-hidden selection:bg-amber-400 selection:text-black">
      <div className="fixed top-0 left-1/3 w-[600px] h-[600px] bg-rose-600/15 rounded-full blur-[180px] pointer-events-none" />
      <div className="fixed bottom-0 right-1/4 w-[500px] h-[500px] bg-amber-500/15 rounded-full blur-[180px] pointer-events-none" />

      <div className="max-w-7xl mx-auto space-y-8 relative z-10">
        <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-amber-500/20 pb-6">
          <div>
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-full text-[10px] font-black bg-amber-400/10 text-amber-400 border border-amber-400/30 uppercase tracking-widest flex items-center gap-1.5 shadow-[0_0_15px_rgba(245,158,11,0.2)]">
                <Sparkles className="w-3 h-3" /> Artist Studio
              </span>
            </div>
            <h1 className="text-3xl font-black text-white tracking-tight mt-2">
              Welcome back,{" "}
              <span className="text-amber-400">
                {user?.name || "Creator"}
              </span>{" "}
            </h1>
            <p className="text-xs text-white/50 mt-1">
              Manage your underground music releases, track analytics, and broadcast live sessions.
            </p>
          </div>

          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => setIsUploadOpen(true)}
            className="px-5 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-black font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(245,158,11,0.4)] transition-all cursor-pointer"
          >
            <Plus className="w-4 h-4 stroke-[3]" /> Upload New Track
          </motion.button>
        </header>

        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.08 }}
                className="bg-[#0b0c10]/80 border border-amber-500/20 rounded-2xl p-5 backdrop-blur-xl relative overflow-hidden group hover:border-amber-500/40 transition-all shadow-inner"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-white/50">
                    {item.title}
                  </span>
                  <div
                    className={`w-10 h-10 rounded-xl bg-gradient-to-tr ${item.color} p-2 text-black flex items-center justify-center shadow-md`}
                  >
                    <Icon className="w-5 h-5 stroke-[2.5]" />
                  </div>
                </div>
                <div className="mt-4">
                  <h3 className="text-2xl font-black text-white">
                    {item.value}
                  </h3>
                  <span className="text-[11px] font-bold text-amber-400 flex items-center gap-1 mt-1">
                    <TrendingUp className="w-3 h-3" /> {item.change}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-black text-white flex items-center gap-2">
                <Music className="w-5 h-5 text-amber-400" /> Your Releases (
                {displayedTracks.length})
              </h2>
              <div className="flex items-center gap-2 bg-black/60 p-1 rounded-xl border border-amber-500/20">
                <button
                  onClick={() => setActiveTab("overview")}
                  className={`px-3 py-1 rounded-lg text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                    activeTab === "overview"
                      ? "bg-amber-400 text-black shadow-sm"
                      : "text-white/60 hover:text-white"
                  }`}
                >
                  All ({tracks.length})
                </button>
                <button
                  onClick={() => setActiveTab("published")}
                  className={`px-3 py-1 rounded-lg text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                    activeTab === "published"
                      ? "bg-amber-400 text-black shadow-sm"
                      : "text-white/60 hover:text-white"
                  }`}
                >
                  Published
                </button>
              </div>
            </div>

            <div className="bg-[#0b0c10]/80 border border-amber-500/20 rounded-2xl p-4 backdrop-blur-xl space-y-3 min-h-[250px] shadow-inner">
              {displayedTracks.length > 0 ? (
                displayedTracks.map((track) => {
                  const isPlayingThis = playingTrackId === track.id;
                  return (
                    <div
                      key={track.id}
                      className="flex items-center justify-between gap-4 p-3 rounded-xl bg-black/50 hover:bg-black/80 border border-amber-500/10 hover:border-amber-500/30 transition-all group"
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <div
                          className="relative w-12 h-12 rounded-xl overflow-hidden group/img flex-shrink-0 cursor-pointer border border-amber-500/20"
                          onClick={() =>
                            setPlayingTrackId(isPlayingThis ? null : track.id)
                          }
                        >
                          <img
                            src={track.cover}
                            alt={track.title}
                            className="w-full h-full object-cover"
                          />
                          <div
                            className={`absolute inset-0 bg-black/70 flex items-center justify-center transition-opacity ${
                              isPlayingThis ? "opacity-100" : "opacity-0 group-hover/img:opacity-100"
                            }`}
                          >
                            {isPlayingThis ? (
                              <Pause className="w-5 h-5 text-amber-400 fill-current" />
                            ) : (
                              <Play className="w-5 h-5 text-white fill-current ml-0.5" />
                            )}
                          </div>
                        </div>

                        <div className="min-w-0">
                          <h4 className="text-xs font-bold text-white truncate group-hover:text-amber-400 transition-colors">
                            {track.title}
                          </h4>
                          <p className="text-[11px] text-white/50 truncate">
                            {track.album || "Single"}
                          </p>
                        </div>
                      </div>

                      <div className="hidden sm:flex items-center gap-6 text-xs text-white/60">
                        <span className="flex items-center gap-1.5">
                          <Play className="w-3.5 h-3.5 text-white/40" />{" "}
                          {track.streams || "0"}
                        </span>
                        <span className="flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5 text-white/40" />{" "}
                          {track.duration || "0:00"}
                        </span>
                        <span
                          className={`px-2.5 py-1 rounded-full text-[10px] font-bold border ${
                            track.status === "Published"
                              ? "bg-amber-400/10 text-amber-400 border-amber-400/30"
                              : "bg-rose-500/10 text-rose-400 border-rose-500/30"
                          }`}
                        >
                          {track.status}
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleDeleteTrack(track.id)}
                          className="p-2 rounded-xl bg-black/60 text-white/40 hover:text-rose-400 hover:bg-rose-500/10 transition-colors cursor-pointer"
                          title="Delete Track"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  );
                })
              ) : (
                <div className="text-center py-16 text-white/40 text-xs flex flex-col items-center justify-center gap-2">
                  <Layers className="w-8 h-8 text-white/30 stroke-[1.5]" />
                  <span>No tracks found in this category. Click "Upload New Track" to start!</span>
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-4 space-y-4">
            <h2 className="text-lg font-black text-white flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-amber-400" /> Demographics
            </h2>
            <div className="bg-[#0b0c10]/80 border border-amber-500/20 rounded-2xl p-5 backdrop-blur-xl space-y-5 shadow-inner">
              <div className="space-y-3">
                <div className="flex justify-between text-xs font-bold">
                  <span className="text-white/70">Top Listener Region</span>
                  <span className="text-amber-400">42% (India)</span>
                </div>
                <div className="w-full h-2 bg-black rounded-full overflow-hidden border border-amber-500/20">
                  <div className="w-[42%] h-full bg-gradient-to-r from-amber-400 to-rose-500 rounded-full" />
                </div>
              </div>

              <div className="p-4 rounded-xl bg-black/60 border border-amber-500/20 text-center space-y-3 shadow-inner">
                <Radio className={`w-6 h-6 mx-auto ${isLive ? "text-rose-400 animate-pulse" : "text-amber-400"}`} />
                <div>
                  <h4 className="text-xs font-black text-white uppercase tracking-wider">
                    {isLive ? "You are currently Live!" : "Live Streaming Ready"}
                  </h4>
                  <p className="text-[10px] text-white/50 mt-0.5">
                    {isLive ? "Broadcasting to 1.2k listeners" : "Broadcast live club audio sessions directly"}
                  </p>
                </div>
                <button
                  onClick={() => setIsLive(!isLive)}
                  className={`w-full py-2.5 font-black text-xs uppercase tracking-wider rounded-xl border transition-all cursor-pointer ${
                    isLive
                      ? "bg-rose-500/20 text-rose-400 border-rose-500/40 hover:bg-rose-500/30 shadow-[0_0_15px_rgba(244,63,94,0.3)]"
                      : "bg-amber-400 text-black border-amber-300 hover:bg-amber-300 shadow-[0_0_15px_rgba(245,158,11,0.3)]"
                  }`}
                >
                  {isLive ? "End Stream" : "Go Live"}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isUploadOpen && (
          <UploadModal
            isOpen={isUploadOpen}
            onClose={() => setIsUploadOpen(false)}
            onSongUploaded={handleSongUploaded}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default ArtistDashBord;