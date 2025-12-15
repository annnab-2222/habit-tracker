import type { Habit } from '../types/habit';

interface HabitStatsProps {
  habits: Habit[];
}

const HabitStats = ({ habits }: HabitStatsProps) => {
  const today = new Date().toISOString().split('T')[0];
  const completedToday = habits.filter((h) =>
    h.completedDates.includes(today)
  ).length;

  const totalStreak = habits.reduce((max, habit) => {
    let streak = 0;
    const sortedDates = [...habit.completedDates].sort().reverse();
    const today = new Date();

    for (let i = 0; i < sortedDates.length; i++) {
      const checkDate = new Date(sortedDates[i]);
      const expectedDate = new Date(today);
      expectedDate.setDate(expectedDate.getDate() - i);

      if (
        checkDate.toISOString().split('T')[0] ===
        expectedDate.toISOString().split('T')[0]
      ) {
        streak++;
      } else {
        break;
      }
    }

    return Math.max(max, streak);
  }, 0);

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="bg-gradient-to-br from-blue-500/20 to-blue-600/20 backdrop-blur-md border border-blue-400/30 rounded-xl p-6 shadow-lg">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-blue-200 text-sm font-semibold uppercase tracking-wide">Total Habits</p>
            <p className="text-4xl font-bold text-blue-300 mt-2">{habits.length}</p>
          </div>
          <div className="text-5xl">📝</div>
        </div>
      </div>
      
      <div className="bg-gradient-to-br from-green-500/20 to-green-600/20 backdrop-blur-md border border-green-400/30 rounded-xl p-6 shadow-lg">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-green-200 text-sm font-semibold uppercase tracking-wide">Completed Today</p>
            <p className="text-4xl font-bold text-green-300 mt-2">{completedToday}</p>
          </div>
          <div className="text-5xl">✅</div>
        </div>
      </div>
      
      <div className="bg-gradient-to-br from-purple-500/20 to-pink-600/20 backdrop-blur-md border border-purple-400/30 rounded-xl p-6 shadow-lg">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-purple-200 text-sm font-semibold uppercase tracking-wide">Best Streak</p>
            <p className="text-4xl font-bold text-purple-300 mt-2">{totalStreak}</p>
          </div>
          <div className="text-5xl">🔥</div>
        </div>
      </div>
    </div>
  );
};

export default HabitStats;
