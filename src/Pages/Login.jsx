import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  Sparkles,
  Disc,
  ArrowRight,
  Flame,
  Volume2,
} from "lucide-react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router";
import { useAuth } from "../context/AuthContext";
import { toast } from "react-toastify";

const containerVariants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.6, staggerChildren: 0.08, delayChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.4, ease: "easeOut" } },
};

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const navigate = useNavigate();

  const { loginUser } = useAuth();

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      role: "listener",
      email: "",
      password: "",
    },
    mode: "onTouched",
  });

  const activeRole = watch("role");

  const onSubmitHandler = (data) => {
    setErrorMessage("");

    const response = loginUser(data);

    if (response.success) {
      toast.success(response.message);

      const actualRole = response.user?.role || data.role;

      if (actualRole === "artist") {
        navigate("/artistdashboard");
      } else {
        navigate("/");
      }
    } else {
      setErrorMessage(response.message);
    }
  };

  return (
    <div className="min-h-screen bg-[#030305] text-white flex items-center justify-center p-4 sm:p-6 relative overflow-hidden font-sans selection:bg-amber-400 selection:text-black">
      
      <motion.div
        animate={{ opacity: [0.2, 0.35, 0.2], scale: [1, 1.2, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-10 left-1/3 -translate-x-1/2 w-[550px] h-[550px] bg-rose-600/15 rounded-full blur-[160px] pointer-events-none"
      />
      <motion.div
        animate={{ opacity: [0.15, 0.3, 0.15], scale: [1.1, 1, 1.1] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-10 right-1/3 w-[500px] h-[500px] bg-amber-500/15 rounded-full blur-[160px] pointer-events-none"
      />

      <motion.div
        className="w-full max-w-5xl bg-[#0b0c10]/80 backdrop-blur-3xl border border-amber-500/30 rounded-[2.5rem] grid grid-cols-1 lg:grid-cols-12 shadow-[0_0_80px_-20px_rgba(245,158,11,0.2)] relative z-10 overflow-hidden"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <div className="lg:col-span-7 relative flex flex-col justify-between p-8 sm:p-12 border-b lg:border-b-0 lg:border-r border-amber-500/20 bg-gradient-to-br from-rose-950/25 via-[#0c0d14] to-black overflow-hidden">
          
          <motion.div
            className="flex items-center justify-between z-10"
            variants={itemVariants}
          >
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-amber-400 to-rose-600 p-0.5 shadow-lg shadow-amber-500/30">
                <div className="w-full h-full bg-black rounded-[14px] flex items-center justify-center">
                  <Disc className="w-5 h-5 text-amber-400 animate-spin" style={{ animationDuration: "10s" }} />
                </div>
              </div>
              <span className="text-xl font-black tracking-wider text-white">
                BLOCK<span className="text-amber-400">CLUB</span>
              </span>
            </div>

            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider bg-rose-500/20 text-rose-300 border border-rose-500/40 backdrop-blur-md">
              <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-ping" />
              Heavy 808 Rig
            </span>
          </motion.div>

          <div className="relative my-10 flex flex-col items-center justify-center z-10">
            <div className="absolute w-72 h-72 bg-gradient-to-tr from-amber-500/20 via-rose-500/20 to-transparent rounded-full blur-3xl" />

            <div className="relative group cursor-pointer">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
                className="w-56 h-56 sm:w-64 sm:h-64 rounded-full bg-black border-4 border-amber-500/30 p-2 shadow-2xl relative flex items-center justify-center"
              >
                <div className="w-full h-full rounded-full border border-amber-500/20 flex items-center justify-center bg-[radial-gradient(circle,_#1e1b4b_10%,_#09090b_70%,_#000000_100%)]">
                  <div className="w-3/4 h-3/4 rounded-full border border-amber-500/20 flex items-center justify-center">
                    <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-gradient-to-br from-amber-400 to-rose-600 p-1 flex items-center justify-center shadow-lg">
                      <div className="w-full h-full rounded-full bg-black flex items-center justify-center border border-amber-500/30">
                        <Disc
                          className="w-8 h-8 text-amber-400 animate-spin"
                          style={{ animationDuration: "4s" }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ y: 10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="absolute -bottom-3 -right-2 bg-[#0b0c10]/90 backdrop-blur-md border border-amber-500/30 px-3 py-1.5 rounded-xl shadow-xl flex items-center gap-2"
              >
                <Volume2 className="w-4 h-4 text-amber-400" />
                <span className="text-[11px] font-mono font-bold text-white">
                  FLAC 96kHz / 808
                </span>
              </motion.div>
            </div>

            <div className="flex items-end gap-1.5 h-8 mt-8">
              {[40, 70, 30, 90, 60, 100, 50, 80, 40, 75, 95, 35, 65].map(
                (height, i) => (
                  <motion.span
                    key={i}
                    animate={{ height: ["20%", `${height}%`, "20%"] }}
                    transition={{
                      duration: 1.2,
                      repeat: Infinity,
                      delay: i * 0.08,
                      ease: "easeInOut",
                    }}
                    className="w-1.5 bg-gradient-to-t from-amber-400 to-rose-600 rounded-full"
                  />
                ),
              )}
            </div>
          </div>

          <motion.div
            className="text-center sm:text-left z-10"
            variants={itemVariants}
          >
            <p className="text-xs font-black tracking-widest text-amber-400 uppercase flex items-center justify-center sm:justify-start gap-1.5 mb-1">
              <Flame className="w-4 h-4 text-rose-500" /> Underground Hip-Hop Headquarter
            </p>
            <h2 className="text-2xl font-black text-white tracking-tight">
              An immersive nightclub experience built for true sound artists.
            </h2>
          </motion.div>
        </div>

        <div className="lg:col-span-5 p-8 sm:p-10 flex flex-col justify-center relative bg-[#06070a]/80">
          <motion.div
            className="w-full max-w-sm mx-auto"
            variants={itemVariants}
          >
            <div className="mb-6">
              <h3 className="text-2xl font-black text-white tracking-tight mb-1">
                Welcome Back
              </h3>
              <p className="text-xs text-white/50 font-medium">
                Enter your credentials to enter the DJ lounge.
              </p>
            </div>

            <motion.div
              variants={itemVariants}
              className="grid grid-cols-2 gap-1.5 p-1 bg-black/60 rounded-2xl border border-amber-500/20 mb-6 shadow-inner"
            >
              <button
                type="button"
                onClick={() => setValue("role", "listener")}
                className={`py-2 rounded-xl text-xs font-black tracking-wider uppercase transition-all duration-300 cursor-pointer ${
                  activeRole === "listener"
                    ? "bg-amber-400 text-black border border-amber-300 shadow-[0_0_15px_rgba(245,158,11,0.4)]"
                    : "text-white/60 hover:text-white"
                }`}
              >
                Listener
              </button>
              <button
                type="button"
                onClick={() => setValue("role", "artist")}
                className={`py-2 rounded-xl text-xs font-black tracking-wider uppercase transition-all duration-300 cursor-pointer ${
                  activeRole === "artist"
                    ? "bg-amber-400 text-black border border-amber-300 shadow-[0_0_15px_rgba(245,158,11,0.4)]"
                    : "text-white/60 hover:text-white"
                }`}
              >
                Artist
              </button>
            </motion.div>

            {errorMessage && (
              <div className="mb-4 p-2.5 bg-rose-500/10 border border-rose-500/30 rounded-xl text-xs text-rose-400 font-semibold text-center">
                {errorMessage}
              </div>
            )}

            <form
              onSubmit={handleSubmit(onSubmitHandler)}
              className="space-y-4"
              noValidate
            >
              <motion.div variants={itemVariants} className="space-y-1">
                <label className="text-[10px] font-black tracking-widest text-white/60 uppercase">
                  Email
                </label>
                <div className="relative group">
                  <Mail
                    className={`w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 transition-colors ${
                      errors.email
                        ? "text-rose-400"
                        : "text-white/40 group-focus-within:text-amber-400"
                    }`}
                  />
                  <input
                    type="email"
                    {...register("email", {
                      required: "Email is required",
                      pattern: {
                        value:
                          /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                        message: "Please enter a valid email address",
                      },
                    })}
                    placeholder="producer@blockclub.com"
                    className={`w-full bg-black/70 border rounded-xl py-2.5 pl-10 pr-4 text-xs text-white placeholder-white/30 focus:outline-none transition-all duration-300 shadow-inner ${
                      errors.email
                        ? "border-rose-500/80 focus:ring-2 focus:ring-rose-500/20"
                        : "border-amber-500/20 focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20"
                    }`}
                  />
                </div>
                {errors.email && (
                  <p className="text-[10px] text-rose-400 mt-1 ml-1 font-medium">
                    {errors.email.message}
                  </p>
                )}
              </motion.div>

              <motion.div variants={itemVariants} className="space-y-1">
                <div className="flex justify-between items-center">
                  <label className="text-[10px] font-black tracking-widest text-white/60 uppercase">
                    Password
                  </label>
                  <button
                    type="button"
                    className="text-[11px] text-amber-400 hover:underline font-bold cursor-pointer"
                  >
                    Forgot?
                  </button>
                </div>
                <div className="relative group">
                  <Lock
                    className={`w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 transition-colors ${
                      errors.password
                        ? "text-rose-400"
                        : "text-white/40 group-focus-within:text-amber-400"
                    }`}
                  />
                  <input
                    type={showPassword ? "text" : "password"}
                    {...register("password", {
                      required: "Password is required",
                      minLength: {
                        value: 6,
                        message: "Password must be at least 6 characters",
                      },
                    })}
                    placeholder="••••••••••••"
                    className={`w-full bg-black/70 border rounded-xl py-2.5 pl-10 pr-10 text-xs text-white placeholder-white/30 focus:outline-none transition-all duration-300 shadow-inner ${
                      errors.password
                        ? "border-rose-500/80 focus:ring-2 focus:ring-rose-500/20"
                        : "border-amber-500/20 focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20"
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 hover:text-white transition-colors cursor-pointer"
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
                {errors.password && (
                  <p className="text-[10px] text-rose-400 mt-1 ml-1 font-medium">
                    {errors.password.message}
                  </p>
                )}
              </motion.div>

              <motion.button
                type="submit"
                disabled={isSubmitting}
                variants={itemVariants}
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                className="w-full mt-2 py-3 px-4 bg-amber-400 hover:bg-amber-300 text-black font-black text-xs uppercase tracking-wider rounded-xl shadow-[0_0_20px_rgba(245,158,11,0.4)] transition-all duration-300 flex items-center justify-center space-x-2 group cursor-pointer"
              >
                <span>
                  Continue to {activeRole === "artist" ? "Studio" : "BlockClub"}
                </span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </motion.button>
            </form>

            <motion.div
              variants={itemVariants}
              className="relative my-5 text-center"
            >
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-amber-500/20" />
              </div>
              <span className="relative px-3 bg-[#07080c] text-[10px] font-black tracking-widest text-white/40 uppercase">
                OR
              </span>
            </motion.div>

            <motion.button
              type="button"
              variants={itemVariants}
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              className="w-full py-2.5 px-4 bg-black/80 hover:bg-black border border-amber-500/20 text-white text-xs font-bold rounded-xl transition-all duration-300 flex items-center justify-center space-x-2.5 cursor-pointer shadow-inner"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24">
                <path
                  fill="#EA4335"
                  d="M12 5c1.6 0 3 .6 4.1 1.6l3.1-3.1C17.3 1.7 14.8 1 12 1 7.5 1 3.7 3.6 1.9 7.3l3.7 2.9C6.5 7.2 9 5 12 5z"
                />
                <path
                  fill="#4285F4"
                  d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5c-.3 1.5-1.1 2.8-2.4 3.7l3.7 2.9c2.2-2 3.7-5 3.7-8.8z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.6 14.8c-.2-.7-.4-1.5-.4-2.3s.2-1.6.4-2.3L1.9 7.3C.7 9.7 0 12.3 0 15s.7 5.3 1.9 7.7l3.7-2.9z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c3.2 0 6-1.1 8-3l-3.7-2.9c-1.1.7-2.5 1.2-4.3 1.2-3 0-5.5-2.2-6.4-5.2L1.9 16C3.7 19.7 7.5 23 12 23z"
                />
              </svg>
              <span>Sign in with Google</span>
            </motion.button>

            <motion.p
              variants={itemVariants}
              className="text-center text-xs text-white/50 mt-6"
            >
              New to BlockClub?{" "}
              <button
                onClick={() => navigate("/register")}
                type="button"
                className="text-amber-400 hover:text-amber-300 font-bold transition-colors ml-1 cursor-pointer underline"
              >
                Create Account
              </button>
            </motion.p>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;