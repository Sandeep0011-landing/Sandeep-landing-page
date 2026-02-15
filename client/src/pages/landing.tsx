import { useEffect } from "react";
import { motion } from "framer-motion";
import { Check, ArrowRight, Shield, Trophy, Zap, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export default function LandingPage() {
  const telegramLink = "https://t.me/+SPusRz5cE_dkYmZl";

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden font-body relative">
      {/* Background Image with Overlay */}
      <div className="fixed inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent z-10" />
        <div className="absolute inset-0 bg-red-900/20 z-10 mix-blend-overlay" />
        <img 
          src="/images/stadium-bg.png" 
          alt="Cricket Stadium" 
          className="w-full h-full object-cover opacity-60"
        />
      </div>

      {/* Floating Particles/Effects (CSS Only for performance) */}
      <div className="fixed inset-0 z-0 pointer-events-none opacity-30">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150"></div>
      </div>

      <div className="relative z-10 container mx-auto px-4 py-8 md:py-16 min-h-screen flex flex-col justify-center">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Content */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:col-span-7 flex flex-col items-start space-y-6 md:space-y-8"
          >
            {/* Header / Name */}
            <div className="space-y-2">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="inline-block px-4 py-1 rounded-full border border-yellow-500/30 bg-yellow-500/10 backdrop-blur-sm mb-4"
              >
                <span className="text-yellow-400 text-sm font-bold tracking-widest uppercase flex items-center gap-2">
                  <Shield className="w-4 h-4" /> #1 Cricket Prediction Channel
                </span>
              </motion.div>
              
              <h1 className="text-6xl md:text-8xl font-display font-bold uppercase leading-none tracking-tighter">
                <span className="text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]">Sandeep</span>
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-yellow-500 to-yellow-700 drop-shadow-[0_0_25px_rgba(234,179,8,0.4)]">
                  Malhotra
                </span>
              </h1>
              
              <p className="font-script text-4xl md:text-5xl text-red-500 -rotate-2 origin-left mt-2 ml-4 drop-shadow-lg">
                Join our winning team
              </p>
            </div>

            {/* Features List */}
            <Card className="w-full max-w-xl bg-black/40 backdrop-blur-xl border-red-900/50 p-6 md:p-8 rounded-2xl relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-red-600/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="space-y-4 relative z-10">
                {[
                  "FIXED TOSS REPORTS",
                  "100% ACCURATE MATCH WINNER",
                  "BIG LIMITED SESSIONS",
                  "JACKPOT CALLS ONLY"
                ].map((item, i) => (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 + (i * 0.1) }}
                    className="flex items-center space-x-4 group/item"
                  >
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-red-600 to-red-800 flex items-center justify-center shadow-[0_0_10px_rgba(220,38,38,0.5)] group-hover/item:scale-110 transition-transform">
                      <Check className="w-5 h-5 text-white stroke-[3]" />
                    </div>
                    <span className="text-lg md:text-xl font-bold uppercase tracking-wide text-gray-100 group-hover/item:text-yellow-400 transition-colors">
                      {item}
                    </span>
                  </motion.div>
                ))}
              </div>
            </Card>

            {/* CTA Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="w-full sm:w-auto"
            >
              <a href={telegramLink} target="_blank" rel="noopener noreferrer" className="block w-full sm:w-auto">
                <Button className="w-full sm:w-auto px-12 py-8 bg-gradient-to-r from-red-700 via-red-600 to-red-700 hover:from-red-600 hover:via-red-500 hover:to-red-600 text-white font-display text-2xl uppercase tracking-widest border-2 border-red-400/30 rounded-xl shadow-[0_0_30px_rgba(220,38,38,0.6)] hover:shadow-[0_0_50px_rgba(220,38,38,0.8)] hover:scale-105 transition-all duration-300 group">
                  <span className="mr-3">Join Telegram Now</span>
                  <ArrowRight className="w-8 h-8 group-hover:translate-x-2 transition-transform" />
                </Button>
                <p className="mt-4 text-center sm:text-left text-gray-400 text-sm flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                  25,000+ Active Members Online
                </p>
              </a>
            </motion.div>
          </motion.div>

          {/* Right Content / Hero Image */}
          <div className="lg:col-span-5 relative hidden lg:block h-[80vh]">
             {/* Glowing circle effect behind the player */}
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-red-600/20 rounded-full blur-[100px] animate-pulse-slow" />
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-yellow-500/10 rounded-full blur-[80px]" />
             
             {/* Player Image */}
             <motion.img 
               initial={{ opacity: 0, scale: 0.9, y: 50 }}
               animate={{ opacity: 1, scale: 1, y: 0 }}
               transition={{ duration: 1, delay: 0.2 }}
               src="/images/cricket-player.png" 
               alt="Pro Cricket Player" 
               className="relative z-10 w-full h-full object-contain drop-shadow-[0_0_30px_rgba(0,0,0,0.8)]"
             />

             {/* Floating Stats Cards */}
             <motion.div 
               initial={{ opacity: 0, x: 50 }}
               animate={{ opacity: 1, x: 0 }}
               transition={{ delay: 1 }}
               className="absolute top-20 -right-4 bg-black/80 backdrop-blur-md border border-yellow-500/30 p-4 rounded-xl shadow-xl z-20"
             >
               <div className="flex items-center gap-3">
                 <Trophy className="w-8 h-8 text-yellow-500" />
                 <div>
                   <p className="text-xs text-gray-400 uppercase tracking-wider">Win Rate</p>
                   <p className="text-xl font-bold text-white">96.5%</p>
                 </div>
               </div>
             </motion.div>

             <motion.div 
               initial={{ opacity: 0, x: -50 }}
               animate={{ opacity: 1, x: 0 }}
               transition={{ delay: 1.2 }}
               className="absolute bottom-40 -left-10 bg-black/80 backdrop-blur-md border border-red-500/30 p-4 rounded-xl shadow-xl z-20"
             >
               <div className="flex items-center gap-3">
                 <Zap className="w-8 h-8 text-red-500" />
                 <div>
                   <p className="text-xs text-gray-400 uppercase tracking-wider">Fast Updates</p>
                   <p className="text-xl font-bold text-white">Live Odds</p>
                 </div>
               </div>
             </motion.div>
          </div>
        </div>
      </div>

      {/* Mobile Background Player (faded) */}
      <div className="lg:hidden absolute bottom-0 right-0 w-3/4 h-1/2 z-0 opacity-40 pointer-events-none">
          <img 
            src="/images/cricket-player.png" 
            alt="Pro Cricket Player" 
            className="w-full h-full object-contain object-bottom"
          />
      </div>
    </div>
  );
}