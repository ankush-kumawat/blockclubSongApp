import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  X,
  UploadCloud,
  Music,
  Image as ImageIcon,
  Disc,
  Clock,
  Sparkles,
  CheckCircle,
  FileAudio,
} from "lucide-react";

const UploadModal = ({ isOpen, onClose, onSongUploaded }) => {
  const [formData, setFormData] = useState({
    title: "",
    album: "",
    duration: "",
    status: "Published",
    cover: "",
    audioUrl: "",
    audioFileName: "", 
  });

  const [coverPreview, setCoverPreview] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (name === "cover") {
      setCoverPreview(value);
    }
  };

  const handleCoverFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setCoverPreview(imageUrl);
      setFormData((prev) => ({ ...prev, cover: imageUrl }));
    }
  };

  const handleAudioFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const objectUrl = URL.createObjectURL(file);
      setFormData((prev) => ({
        ...prev,
        audioUrl: objectUrl,
        audioFileName: file.name,
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title.trim()) return;

    setIsSubmitting(true);

    setTimeout(() => {
      const newTrack = {
        id: Date.now(),
        title: formData.title,
        album: formData.album || "Single",
        streams: "0",
        duration: formData.duration || "03:15",
        releaseDate: new Date().toLocaleDateString("en-GB", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        }),
        status: formData.status,
        cover:
          coverPreview ||
          "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=500&q=80",
        audioUrl: formData.audioUrl || "",
      };

      onSongUploaded(newTrack);
      setIsSubmitting(false);
      onClose();
    }, 800);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 15 }}
        className="w-full max-w-lg bg-[#0b0c10] border border-amber-500/30 rounded-[2.5rem] p-6 sm:p-8 shadow-[0_0_80px_-20px_rgba(245,158,11,0.2)] relative overflow-hidden text-white max-h-[90vh] overflow-y-auto selection:bg-amber-400 selection:text-black"
      >
        <div className="absolute -top-12 -left-12 w-48 h-48 bg-rose-600/20 rounded-full blur-[80px] pointer-events-none" />
        <div className="absolute -bottom-12 -right-12 w-48 h-48 bg-amber-500/20 rounded-full blur-[80px] pointer-events-none" />

        <div className="flex items-center justify-between pb-5 border-b border-amber-500/20">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-amber-400/10 border border-amber-400/30 text-amber-400 flex items-center justify-center shadow-[0_0_15px_rgba(245,158,11,0.2)]">
              <UploadCloud className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-black tracking-tight text-white flex items-center gap-2">
                Release New Track <Sparkles className="w-4 h-4 text-amber-400 animate-pulse" />
              </h3>
              <p className="text-[11px] text-white/50">
                Publish your underground club audio release to fans worldwide
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-black/60 border border-amber-500/20 text-white/60 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <label className="block text-xs font-black uppercase tracking-wider text-white/70 mb-1.5">
              Track Title *
            </label>
            <div className="relative group">
              <Music className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-white/40 group-focus-within:text-amber-400 transition-colors" />
              <input
                type="text"
                name="title"
                required
                value={formData.title}
                onChange={handleChange}
                placeholder="e.g. Cyberpunk Reverie"
                className="w-full bg-black/70 border border-amber-500/20 focus:border-amber-400 rounded-xl py-2.5 pl-10 pr-4 text-xs font-medium text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-amber-400/20 transition-all shadow-inner"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-black uppercase tracking-wider text-white/70 mb-1.5">
              Audio File * (.mp3, .wav, .m4a)
            </label>
            <div className="flex gap-3 items-center">
              <div className="relative flex-1 group">
                <FileAudio className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-white/40 group-focus-within:text-amber-400 transition-colors" />
                <input
                  type="text"
                  name="audioUrl"
                  value={formData.audioUrl}
                  onChange={handleChange}
                  placeholder="Paste Audio URL or Browse local file"
                  className="w-full bg-black/70 border border-amber-500/20 focus:border-amber-400 rounded-xl py-2.5 pl-10 pr-4 text-xs font-medium text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-amber-400/20 transition-all shadow-inner"
                />
              </div>

              <label className="px-3.5 py-2.5 bg-amber-400/10 border border-amber-400/30 hover:bg-amber-400/20 rounded-xl text-xs font-black uppercase tracking-wider cursor-pointer text-amber-400 transition whitespace-nowrap shadow-sm">
                Browse Audio
                <input
                  type="file"
                  accept="audio/*"
                  onChange={handleAudioFileUpload}
                  className="hidden"
                />
              </label>
            </div>

            {formData.audioUrl && (
              <div className="mt-2 flex items-center gap-2 p-2.5 rounded-xl bg-black/60 border border-amber-500/20 text-[11px] text-amber-400 font-bold shadow-inner">
                <CheckCircle className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <span className="truncate">
                  {formData.audioFileName || "Audio file attached"}
                </span>
              </div>
            )}
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-black uppercase tracking-wider text-white/70 mb-1.5">
                Album / EP Title
              </label>
              <div className="relative group">
                <Disc className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-white/40 group-focus-within:text-amber-400 transition-colors" />
                <input
                  type="text"
                  name="album"
                  value={formData.album}
                  onChange={handleChange}
                  placeholder="Single"
                  className="w-full bg-black/70 border border-amber-500/20 focus:border-amber-400 rounded-xl py-2.5 pl-10 pr-4 text-xs font-medium text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-amber-400/20 transition-all shadow-inner"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-black uppercase tracking-wider text-white/70 mb-1.5">
                Duration (mm:ss)
              </label>
              <div className="relative group">
                <Clock className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-white/40 group-focus-within:text-amber-400 transition-colors" />
                <input
                  type="text"
                  name="duration"
                  value={formData.duration}
                  onChange={handleChange}
                  placeholder="03:45"
                  className="w-full bg-black/70 border border-amber-500/20 focus:border-amber-400 rounded-xl py-2.5 pl-10 pr-4 text-xs font-medium text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-amber-400/20 transition-all shadow-inner"
                />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-black uppercase tracking-wider text-white/70 mb-1.5">
              Cover Artwork URL or Image File
            </label>
            <div className="flex gap-3 items-center">
              <div className="relative flex-1 group">
                <ImageIcon className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-white/40 group-focus-within:text-amber-400 transition-colors" />
                <input
                  type="url"
                  name="cover"
                  value={formData.cover}
                  onChange={handleChange}
                  placeholder="https://image-url.com/cover.jpg"
                  className="w-full bg-black/70 border border-amber-500/20 focus:border-amber-400 rounded-xl py-2.5 pl-10 pr-4 text-xs font-medium text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-amber-400/20 transition-all shadow-inner"
                />
              </div>

              <label className="px-3.5 py-2.5 bg-black/60 border border-amber-500/20 hover:border-amber-500/40 rounded-xl text-xs font-black uppercase tracking-wider cursor-pointer text-white/70 hover:text-white transition whitespace-nowrap shadow-inner">
                Browse
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleCoverFileUpload}
                  className="hidden"
                />
              </label>
            </div>

            {coverPreview && (
              <div className="mt-3 flex items-center gap-3 p-2.5 rounded-xl bg-black/60 border border-amber-500/20 shadow-inner">
                <img
                  src={coverPreview}
                  alt="Cover Preview"
                  className="w-12 h-12 rounded-lg object-cover border border-amber-500/30"
                />
                <span className="text-[11px] text-amber-400 font-bold flex items-center gap-1">
                  <CheckCircle className="w-3.5 h-3.5" /> Artwork Preview Attached
                </span>
              </div>
            )}
          </div>

          <div>
            <label className="block text-xs font-black uppercase tracking-wider text-white/70 mb-1.5">
              Release Status
            </label>
            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
              className="w-full bg-black/70 border border-amber-500/20 focus:border-amber-400 rounded-xl py-2.5 px-3 text-xs font-medium text-white focus:outline-none focus:ring-2 focus:ring-amber-400/20 transition-all cursor-pointer shadow-inner"
            >
              <option value="Published" className="bg-[#0b0c10] text-white">Published Immediately</option>
              <option value="Draft" className="bg-[#0b0c10] text-white">Save as Draft</option>
            </select>
          </div>

          {/* Submit Action */}
          <div className="pt-2 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-xl bg-black/60 border border-amber-500/20 text-white/60 hover:text-white font-black text-xs uppercase tracking-wider transition cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-6 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-black font-black text-xs uppercase tracking-wider shadow-[0_0_20px_rgba(245,158,11,0.4)] transition cursor-pointer flex items-center gap-2"
            >
              {isSubmitting ? "Publishing..." : "Publish Track"}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};

export default UploadModal;