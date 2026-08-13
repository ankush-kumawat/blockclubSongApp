import React, { useState, useContext } from "react";
import { motion } from "framer-motion";
import {
  User,
  AtSign,
  Mail,
  Lock,
  Music,
  Mic2,
  ArrowRight,
  Speaker,
  Headphones,
  Radio,
  Eye,
  EyeOff,
  Sparkles,
  Disc,
} from "lucide-react";
import { useForm } from "react-hook-form";
import { authContextData } from "../context/AuthContext";
import { useNavigate } from "react-router";
import { toast } from "react-toastify";

const containerVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.6,
      ease: [0.16, 1, 0.3, 1],
      staggerChildren: 0.08,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 15 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: "easeOut" },
  },
};

const Register = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const navigate = useNavigate();

  const {
    handleSubmit,
    register,
    setValue,
    watch,
    formState: { errors },
  } = useForm({
    defaultValues: {
      role: "listener",
    },
    mode: "onTouched",
  });

  const currentRole = watch("role");
  const passwordValue = watch("password");
  const { registerUser } = useContext(authContextData);

  const submithandler = (data) => {
    const res = registerUser(data);

    if (!res.success) {
      toast.error(res.message);
      return;
    }
    toast.success(res.message);
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-[#030305] text-white flex flex-col justify-center items-center p-4 sm:p-6 relative overflow-hidden font-sans selection:bg-amber-400 selection:text-black">
      
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.2, 0.35, 0.2],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-10 left-1/2 -translate-x-1/2 w-[550px] h-[550px] bg-rose-600/20 rounded-full blur-[160px] pointer-events-none"
      />
      <motion.div
        animate={{
          scale: [1, 1.15, 1],
          opacity: [0.15, 0.3, 0.15],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute -bottom-20 -right-20 w-[450px] h-[450px] bg-amber-500/20 rounded-full blur-[160px] pointer-events-none"
      />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="w-full max-w-md bg-[#0b0c10]/80 backdrop-blur-3xl border border-amber-500/30 hover:border-amber-500/50 rounded-[2.5rem] p-7 sm:p-9 shadow-[0_0_80px_-20px_rgba(245,158,11,0.2)] relative z-10 transition-all duration-500"
      >
        <motion.div variants={itemVariants} className="text-center mb-6 relative">
          <div className="inline-flex items-center justify-center gap-2.5 mb-2">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-amber-400 to-rose-600 p-0.5 shadow-lg shadow-amber-500/30">
              <div className="w-full h-full bg-black rounded-[10px] flex items-center justify-center">
                <Disc className="w-4 h-4 text-amber-400 animate-spin" style={{ animationDuration: "8s" }} />
              </div>
            </div>

            <h1 className="text-2xl font-black tracking-wider text-white">
              BLOCK<span className="text-amber-400">CLUB</span>
            </h1>
          </div>

          <p className="text-white/50 text-[11px] font-bold tracking-widest uppercase flex items-center justify-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
            Join the underground sound revolution
          </p>
        </motion.div>

        <form onSubmit={handleSubmit(submithandler)} className="space-y-3.5" noValidate>
          <motion.div
            variants={itemVariants}
            className="grid grid-cols-2 gap-1.5 p-1 bg-black/60 rounded-2xl border border-amber-500/20 mb-5 relative shadow-inner"
          >
            <button
              type="button"
              onClick={() => setValue("role", "listener")}
              className={`flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-black tracking-wider uppercase transition-all duration-300 cursor-pointer ${
                currentRole === "listener"
                  ? "bg-amber-400 text-black border border-amber-300 shadow-[0_0_15px_rgba(245,158,11,0.4)]"
                  : "text-white/60 hover:text-white"
              }`}
            >
              <Music className="w-4 h-4" />
              Listener
            </button>

            <button
              type="button"
              onClick={() => setValue("role", "artist")}
              className={`flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-black tracking-wider uppercase transition-all duration-300 cursor-pointer ${
                currentRole === "artist"
                  ? "bg-amber-400 text-black border border-amber-300 shadow-[0_0_15px_rgba(245,158,11,0.4)]"
                  : "text-white/60 hover:text-white"
              }`}
            >
              <Mic2 className="w-4 h-4" />
              Artist
            </button>
          </motion.div>

          <motion.div variants={itemVariants}>
            <div className="relative group">
              <User className={`w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 transition-colors ${
                errors.fullName ? "text-rose-400" : "text-white/40 group-focus-within:text-amber-400"
              }`} />
              <input
                {...register("fullName", {
                  required: "Full Name is required",
                  minLength: { value: 2, message: "Name must be at least 2 characters" },
                })}
                type="text"
                placeholder="Full Name"
                className={`w-full bg-black/70 border rounded-xl py-2.5 pl-10 pr-4 text-xs text-white placeholder-white/30 focus:outline-none transition-all duration-300 shadow-inner ${
                  errors.fullName
                    ? "border-rose-500/80 focus:ring-2 focus:ring-rose-500/20"
                    : "border-amber-500/20 focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20"
                }`}
              />
            </div>
            {errors.fullName && (
              <p className="text-[10px] text-rose-400 mt-1 ml-1.5 font-medium">{errors.fullName.message}</p>
            )}
          </motion.div>

          <motion.div variants={itemVariants}>
            <div className="relative group">
              <AtSign className={`w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 transition-colors ${
                errors.username ? "text-rose-400" : "text-white/40 group-focus-within:text-amber-400"
              }`} />
              <input
                {...register("username", {
                  required: "Username is required",
                  minLength: { value: 3, message: "Username must be at least 3 characters" },
                  pattern: {
                    value: /^[a-zA-Z0-9_]+$/,
                    message: "Only letters, numbers & underscores allowed",
                  },
                })}
                type="text"
                placeholder="Username"
                className={`w-full bg-black/70 border rounded-xl py-2.5 pl-10 pr-4 text-xs text-white placeholder-white/30 focus:outline-none transition-all duration-300 shadow-inner ${
                  errors.username
                    ? "border-rose-500/80 focus:ring-2 focus:ring-rose-500/20"
                    : "border-amber-500/20 focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20"
                }`}
              />
            </div>
            {errors.username && (
              <p className="text-[10px] text-rose-400 mt-1 ml-1.5 font-medium">{errors.username.message}</p>
            )}
          </motion.div>

          <motion.div variants={itemVariants}>
            <div className="relative group">
              <Mail className={`w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 transition-colors ${
                errors.email ? "text-rose-400" : "text-white/40 group-focus-within:text-amber-400"
              }`} />
              <input
                {...register("email", {
                  required: "Email is required",
                  pattern: {
                    value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                    message: "Please enter a valid email address",
                  },
                })}
                type="email"
                placeholder="Email Address"
                className={`w-full bg-black/70 border rounded-xl py-2.5 pl-10 pr-4 text-xs text-white placeholder-white/30 focus:outline-none transition-all duration-300 shadow-inner ${
                  errors.email
                    ? "border-rose-500/80 focus:ring-2 focus:ring-rose-500/20"
                    : "border-amber-500/20 focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20"
                }`}
              />
            </div>
            {errors.email && (
              <p className="text-[10px] text-rose-400 mt-1 ml-1.5 font-medium">{errors.email.message}</p>
            )}
          </motion.div>

          <motion.div variants={itemVariants} className="grid grid-cols-2 gap-3">
            <div>
              <div className="relative group">
                <Lock className={`w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 transition-colors ${
                  errors.password ? "text-rose-400" : "text-white/40 group-focus-within:text-amber-400"
                }`} />
                <input
                  type={showPassword ? "text" : "password"}
                  {...register("password", {
                    required: "Password required",
                    minLength: { value: 6, message: "Min 6 characters" },
                  })}
                  placeholder="Password"
                  className={`w-full bg-black/70 border rounded-xl py-2.5 pl-9 pr-8 text-xs text-white placeholder-white/30 focus:outline-none transition-all duration-300 shadow-inner ${
                    errors.password
                      ? "border-rose-500/80 focus:ring-2 focus:ring-rose-500/20"
                      : "border-amber-500/20 focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20"
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-white/40 hover:text-white transition-colors cursor-pointer"
                >
                  {showPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                </button>
              </div>
              {errors.password && (
                <p className="text-[10px] text-rose-400 mt-1 ml-1 font-medium">{errors.password.message}</p>
              )}
            </div>

            <div>
              <div className="relative group">
                <Lock className={`w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 transition-colors ${
                  errors.confirmPassword ? "text-rose-400" : "text-white/40 group-focus-within:text-amber-400"
                }`} />
                <input
                  {...register("confirmPassword", {
                    required: "Confirm password",
                    validate: (value) =>
                      value === passwordValue || "Passwords do not match",
                  })}
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Confirm"
                  className={`w-full bg-black/70 border rounded-xl py-2.5 pl-9 pr-8 text-xs text-white placeholder-white/30 focus:outline-none transition-all duration-300 shadow-inner ${
                    errors.confirmPassword
                      ? "border-rose-500/80 focus:ring-2 focus:ring-rose-500/20"
                      : "border-amber-500/20 focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20"
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-white/40 hover:text-white transition-colors cursor-pointer"
                >
                  {showConfirmPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                </button>
              </div>
              {errors.confirmPassword && (
                <p className="text-[10px] text-rose-400 mt-1 ml-1 font-medium">{errors.confirmPassword.message}</p>
              )}
            </div>
          </motion.div>

          <motion.div variants={itemVariants}>
            <div className="flex items-center space-x-2.5 pt-1">
              <input
                {...register("agreeToTerms", {
                  required: "You must accept the terms",
                })}
                type="checkbox"
                id="agreeToTerms"
                className="w-4 h-4 rounded bg-black border-amber-500/30 text-amber-400 focus:ring-amber-400/40 focus:ring-offset-black cursor-pointer accent-amber-400"
              />
              <label
                htmlFor="agreeToTerms"
                className="text-xs text-white/60 cursor-pointer select-none leading-relaxed"
              >
                I agree to the{" "}
                <a
                  href="#terms"
                  className="text-white underline decoration-white/30 hover:decoration-amber-400 hover:text-amber-400 transition-colors font-medium"
                >
                  Terms of Service
                </a>{" "}
                and{" "}
                <a
                  href="#privacy"
                  className="text-white underline decoration-white/30 hover:decoration-amber-400 hover:text-amber-400 transition-colors font-medium"
                >
                  Privacy Policy
                </a>
                .
              </label>
            </div>
            {errors.agreeToTerms && (
              <p className="text-[10px] text-rose-400 mt-1 ml-1 font-medium">{errors.agreeToTerms.message}</p>
            )}
          </motion.div>

          <motion.button
            variants={itemVariants}
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            className="w-full mt-2 py-3 px-4 bg-amber-400 hover:bg-amber-300 text-black font-black text-xs uppercase tracking-wider rounded-xl shadow-[0_0_20px_rgba(245,158,11,0.4)] transition-all duration-300 flex items-center justify-center space-x-2 group cursor-pointer"
          >
            <span>Create Account</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </motion.button>
        </form>

        <motion.p variants={itemVariants} className="text-center text-xs text-white/50 mt-5">
          Already have an account?{" "}
          <button
            onClick={() => navigate("/login")}
            type="button"
            className="text-amber-400 hover:text-amber-300 font-bold ml-1 transition-colors cursor-pointer underline"
          >
            Log in
          </button>
        </motion.p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.5 }}
        className="flex items-center space-x-6 mt-6 text-white/30"
      >
        <Speaker className="w-5 h-5 hover:text-amber-400 transition-colors cursor-pointer hover:scale-110 transform duration-200" />
        <Headphones className="w-5 h-5 hover:text-amber-400 transition-colors cursor-pointer hover:scale-110 transform duration-200" />
        <Radio className="w-5 h-5 hover:text-amber-400 transition-colors cursor-pointer hover:scale-110 transform duration-200" />
      </motion.div>
    </div>
  );
};

export default Register;