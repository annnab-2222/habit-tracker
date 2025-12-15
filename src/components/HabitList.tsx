import type { Habit } from '../types/habit';

interface HabitListProps {
  habits: Habit[];
  selectedDate: string;
  onToggleHabit: (id: string, date: string) => void;
  onDeleteHabit: (id: string) => void;
  onSelectDate: (date: string) => void;
}

const HabitList = ({
  habits,
  selectedDate,
  onToggleHabit,
  onDeleteHabit,
  onSelectDate,
}: HabitListProps) => {
  if (habits.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="text-6xl mb-4">🌟</div>
        <p className="text-gray-300 text-xl font-semibold">No habits yet.</p>
        <p className="text-gray-400 mt-2">Create your first habit to get started!</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20">
        <label className="block text-white text-sm font-semibold uppercase tracking-wide mb-3">
          📅 Select Date
        </label>
        <input
          type="date"
          value={selectedDate}
          onChange={(e) => onSelectDate(e.target.value)}
          className="w-full md:w-64 px-5 py-3 bg-white/20 border border-white/30 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-white transition-all"
        />
      </div>

      <div className="space-y-4">
        {habits.map((habit) => {
          const isCompleted = habit.completedDates.includes(selectedDate);
          const colorClasses: Record<string, { border: string; bg: string; text: string }> = {
            blue: { border: 'border-blue-500', bg: 'bg-blue-500/20', text: 'text-blue-300' },
            red: { border: 'border-red-500', bg: 'bg-red-500/20', text: 'text-red-300' },
            green: { border: 'border-green-500', bg: 'bg-green-500/20', text: 'text-green-300' },
            yellow: { border: 'border-yellow-500', bg: 'bg-yellow-500/20', text: 'text-yellow-300' },
            purple: { border: 'border-purple-500', bg: 'bg-purple-500/20', text: 'text-purple-300' },
          };

          const colors = colorClasses[habit.color] || colorClasses.blue;

          return (
            <div
              key={habit.id}
              className={`border-l-4 ${colors.border} ${colors.bg} backdrop-blur-md p-6 rounded-lg shadow-lg border border-white/20 flex items-center justify-between transition-all hover:shadow-xl`}
            >
              <div className="flex items-center flex-1">
                <input
                  type="checkbox"
                  checked={isCompleted}
                  onChange={() => onToggleHabit(habit.id, selectedDate)}
                  className="w-6 h-6 cursor-pointer rounded accent-purple-500"
                />
                <label className={`ml-4 text-lg font-semibold cursor-pointer transition-all ${
                  isCompleted 
                    ? 'line-through text-gray-400' 
                    : `text-white ${colors.text}`
                }`}>
                  {habit.name}
                </label>
              </div>
              <button
                onClick={() => onDeleteHabit(habit.id)}
                className="ml-4 px-4 py-2 text-red-300 hover:bg-red-500/30 rounded-lg transition-all transform hover:scale-105"
              >
                🗑️ Delete
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default HabitList;
