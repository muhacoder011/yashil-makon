import React from "react";
import { Shield, Medal, Trophy, Gem, Crown, Flame, Award, Star, Zap, Users } from "lucide-react";
import { LeagueType } from "../../types";

interface LeagueIconProps {
  type: LeagueType | string;
  className?: string;
}

export const LeagueIcon: React.FC<LeagueIconProps> = ({ type, className = "w-5 h-5" }) => {
  switch (type) {
    case "Bronze":
      return <Shield className={`${className} text-amber-700 fill-amber-700/20`} />;
    case "Silver":
      return <Medal className={`${className} text-slate-400 fill-slate-400/20`} />;
    case "Gold":
      return <Trophy className={`${className} text-amber-500 fill-amber-500/20`} />;
    case "Diamond":
      return <Gem className={`${className} text-sky-500 fill-sky-500/20`} />;
    case "Elite":
      return <Crown className={`${className} text-indigo-500 fill-indigo-500/20`} />;
    case "Master":
      return <Flame className={`${className} text-rose-500 fill-rose-500/20`} />;
    default:
      return <Shield className={`${className} text-indigo-600`} />;
  }
};
