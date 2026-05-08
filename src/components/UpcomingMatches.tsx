"use client";

import { Match } from "@/lib/types";
import CountdownTimer from "./CountdownTimer";

interface UpcomingMatchesProps {
  matches: Match[];
}

export default function UpcomingMatches({ matches }: UpcomingMatchesProps) {
  const sortedMatches = [...matches]
    .filter((m) => m.status === "upcoming")
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  const nextMatch = sortedMatches[0];
  const otherMatches = sortedMatches.slice(1, 5);

  if (!nextMatch) return null;

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString("en-KE", {
      weekday: "short",
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const formatTime = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleTimeString("en-KE", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
  };

  return (
    <section id="matches" className="bg-gray-900 text-white py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <h2 className="text-center text-2xl sm:text-3xl font-black tracking-tight mb-4">
          UPCOMING MATCHES
        </h2>
        <p className="text-center text-gray-400 text-sm mb-12 max-w-lg mx-auto">
          Don&apos;t miss the action. Get your jersey ready for the next big
          match.
        </p>

        {/* Featured next match */}
        <div className="bg-gradient-to-br from-green-900/50 via-gray-800 to-red-900/30 rounded-2xl p-8 sm:p-12 mb-10 border border-gray-700/50">
          <div className="text-center mb-2">
            <span className="inline-block bg-green-700 text-white text-[10px] font-bold tracking-widest px-3 py-1 rounded-full uppercase">
              Next Match
            </span>
          </div>
          <p className="text-center text-sm text-gray-400 mt-3 tracking-wider">
            {nextMatch.competition}
          </p>

          {/* Teams */}
          <div className="flex items-center justify-center gap-6 sm:gap-12 my-8">
            <div className="flex flex-col items-center gap-3">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gray-700/50 flex items-center justify-center text-2xl font-bold">
                {nextMatch.homeTeam.slice(0, 2).toUpperCase()}
              </div>
              <span className="text-sm sm:text-base font-bold">
                {nextMatch.homeTeam}
              </span>
            </div>

            <div className="text-center">
              <span className="text-3xl sm:text-4xl font-black text-gray-500">
                VS
              </span>
            </div>

            <div className="flex flex-col items-center gap-3">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gray-700/50 flex items-center justify-center text-2xl font-bold">
                {nextMatch.awayTeam.slice(0, 2).toUpperCase()}
              </div>
              <span className="text-sm sm:text-base font-bold">
                {nextMatch.awayTeam}
              </span>
            </div>
          </div>

          {/* Countdown */}
          <CountdownTimer
            targetDate={nextMatch.date}
            label="Kickoff countdown:"
          />

          <div className="text-center mt-6">
            <p className="text-xs text-gray-500">
              {formatDate(nextMatch.date)} &bull; {formatTime(nextMatch.date)}
            </p>
            <p className="text-xs text-gray-500 mt-1">{nextMatch.venue}</p>
          </div>
        </div>

        {/* Other upcoming matches grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {otherMatches.map((match) => (
            <div
              key={match.id}
              className="bg-gray-800/50 rounded-xl p-5 border border-gray-700/30 hover:border-green-700/50 transition-colors"
            >
              <p className="text-[10px] text-green-500 tracking-widest uppercase font-semibold mb-3">
                {match.competition}
              </p>

              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-gray-700/50 flex items-center justify-center text-[10px] font-bold">
                    {match.homeTeam.slice(0, 2).toUpperCase()}
                  </div>
                  <span className="text-xs font-semibold truncate max-w-[80px]">
                    {match.homeTeam}
                  </span>
                </div>
                <span className="text-xs text-gray-500 font-bold mx-1">
                  vs
                </span>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold truncate max-w-[80px] text-right">
                    {match.awayTeam}
                  </span>
                  <div className="w-8 h-8 rounded-full bg-gray-700/50 flex items-center justify-center text-[10px] font-bold">
                    {match.awayTeam.slice(0, 2).toUpperCase()}
                  </div>
                </div>
              </div>

              <div className="text-center">
                <CountdownTimer targetDate={match.date} />
              </div>

              <div className="mt-3 pt-3 border-t border-gray-700/30">
                <p className="text-[10px] text-gray-500 text-center">
                  {formatDate(match.date)} &bull; {formatTime(match.date)}
                </p>
                <p className="text-[10px] text-gray-500 text-center mt-0.5">
                  {match.venue}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
