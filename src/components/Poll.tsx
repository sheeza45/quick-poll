"use client";

import { useState } from "react";

export default function Poll() {
  const [votes, setVotes] = useState({ optionA: 0, optionB: 0 });
  const [voted, setVoted] = useState(false);

  const totalVotes = votes.optionA + votes.optionB;

  const handleVote = (option: "optionA" | "optionB") => {
    if (!voted) {
      setVotes((prev) => ({ ...prev, [option]: prev[option] + 1 }));
      setVoted(true);
    }
  };

  return (
    <div className="bg-white/90 p-8 rounded-2xl shadow-xl w-full max-w-md text-center">
      <h2 className="text-2xl font-bold mb-6">🗳️ Which is better?</h2>

      <div className="space-y-4">
        <button
          onClick={() => handleVote("optionA")}
          disabled={voted}
          className="w-full px-4 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:opacity-50"
        >
          Option A
        </button>
        <button
          onClick={() => handleVote("optionB")}
          disabled={voted}
          className="w-full px-4 py-3 bg-green-500 text-white rounded-lg hover:bg-green-600 disabled:opacity-50"
        >
          Option B
        </button>
      </div>

      {totalVotes > 0 && (
        <div className="mt-6">
          <p className="mb-2 font-semibold">Results:</p>
          <div className="w-full bg-gray-200 rounded-full h-6 overflow-hidden flex">
            <div
              className="bg-blue-500 h-6 text-xs text-center text-white"
              style={{ width: `${(votes.optionA / totalVotes) * 100}%` }}
            >
              {Math.round((votes.optionA / totalVotes) * 100)}%
            </div>
            <div
              className="bg-green-500 h-6 text-xs text-center text-white"
              style={{ width: `${(votes.optionB / totalVotes) * 100}%` }}
            >
              {Math.round((votes.optionB / totalVotes) * 100)}%
            </div>
          </div>
          <p className="mt-3 text-gray-700">{totalVotes} votes total</p>
        </div>
      )}
    </div>
  );
}
