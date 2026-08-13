import React, { createContext, useState, useEffect, useRef } from "react";
import axios from "axios";

export const SongDataContext = createContext();

const SongContext = ({ children }) => {
  const [songs, setSongs] = useState([]);
  const [currentTrack, setCurrentTrack] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [loading, setLoading] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem("favoriteTracks");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return [];
      }
    }
    return [];
  });

  const audioRef = useRef(new Audio());

  useEffect(() => {
    searchSongs("Arijit Singh");
  }, []);

  useEffect(() => {
    const audio = audioRef.current;

    const handleTimeUpdate = () => setCurrentTime(audio.currentTime || 0);
    const handleLoadedMetadata = () => setDuration(audio.duration || 0);
    const handleEnded = () => setIsPlaying(false);

    audio.addEventListener("timeupdate", handleTimeUpdate);
    audio.addEventListener("loadedmetadata", handleLoadedMetadata);
    audio.addEventListener("ended", handleEnded);

    return () => {
      audio.removeEventListener("timeupdate", handleTimeUpdate);
      audio.removeEventListener("loadedmetadata", handleLoadedMetadata);
      audio.removeEventListener("ended", handleEnded);
    };
  }, []);

  const toggleFavorite = (track) => {
    setFavorites((prevFavorites) => {
      const isAlreadyFav = prevFavorites.some((item) => item.id === track.id);
      let updated;
      if (isAlreadyFav) {
        updated = prevFavorites.filter((item) => item.id !== track.id);
      } else {
        updated = [...prevFavorites, track];
      }
      localStorage.setItem("favoriteTracks", JSON.stringify(updated));
      return updated;
    });
  };

  const searchSongs = async (query) => {
    if (!query || !query.trim()) return;

    setLoading(true);
    try {
      const response = await axios.get("https://itunes.apple.com/search", {
        params: {
          term: query,
          media: "music",
          entity: "song",
          limit: 20,
        },
      });

      const items = response.data?.results || [];

      const formatted = items.map((song) => ({
        id: String(song.trackId),
        title: song.trackName,
        artist: song.artistName,
        album: song.collectionName || "Single",
        cover: song.artworkUrl100
          ? song.artworkUrl100.replace("100x100bb", "600x600bb")
          : "https://via.placeholder.com/300",
        audioUrl: song.previewUrl,
        duration: "0:30",
        addedDate: "Recently",
      }));

      setSongs(formatted);
    } catch (error) {
      console.error("API Search Error:", error.message);
    } finally {
      setLoading(false);
    }
  };

  const handlePlayTrack = (track) => {
    if (!track.audioUrl) {
      alert("Audio file not available for this song.");
      return;
    }

    if (currentTrack?.id === track.id) {
      if (isPlaying) {
        audioRef.current.pause();
        setIsPlaying(false);
      } else {
        audioRef.current.play();
        setIsPlaying(true);
      }
    } else {
      setCurrentTrack(track);
      audioRef.current.src = track.audioUrl;
      audioRef.current.play().catch((err) => console.error("Play Error:", err));
      setIsPlaying(true);
    }
  };

  const handleSeek = (newTime) => {
    if (audioRef.current) {
      audioRef.current.currentTime = newTime;
      setCurrentTime(newTime);
    }
  };

  return (
    <SongDataContext.Provider
      value={{
        songs,
        favorites,
        toggleFavorite,
        currentTrack,
        isPlaying,
        loading,
        currentTime,
        duration,
        searchSongs,
        handlePlayTrack,
        handleSeek,
      }}
    >
      {children}
    </SongDataContext.Provider>
  );
};

export default SongContext;