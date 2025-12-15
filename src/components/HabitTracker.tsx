import { useState } from 'react';
// Lightweight local icon fallbacks to avoid an external dependency on 'lucide-react'
const Calendar = (props: any) => <span {...props} role="img" aria-label="calendar">📅</span>;
const TrendingUp = (props: any) => <span {...props} role="img" aria-label="trending-up">📈</span>;
const Target = (props: any) => <span {...props} role="img" aria-label="target">🎯</span>;
const Award = (props: any) => <span {...props} role="img" aria-label="award">🏆</span>;
const Plus = (props: any) => <span {...props} role="img" aria-label="plus">➕</span>;
const X = (props: any) => <span {...props} role="img" aria-label="x">✖️</span>;
const Check = (props: any) => <span {...props} role="img" aria-label="check">✔️</span>;

interface Habit {
  id: number;
  name: string;
  color: string;
}

export default function HabitTracker() {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [habits, setHabits] = useState<Habit[]>([
    { id: 1, name: 'Meditating', color: '#f87171' },
    { id: 2, name: 'Journaling', color: '#fb923c' },
    { id: 3, name: 'Yoga', color: '#fbbf24' },
    { id: 4, name: 'Call a Friend', color: '#a3e635' },
    { id: 5, name: 'Morning walk', color: '#4ade80' },
    { id: 6, name: 'Read a Book', color: '#2dd4bf' },
    { id: 7, name: 'Budget Tracker', color: '#38bdf8' },
    { id: 8, name: 'Meal prep', color: '#818cf8' },
    { id: 9, name: 'Finance Blog', color: '#c084fc' },
    { id: 10, name: 'Gym', color: '#e879f9' }
  ]);
  const [completions, setCompletions] = useState<Record<string, boolean>>({});
  const [showAddHabit, setShowAddHabit] = useState(false);
  const [newHabitName, setNewHabitName] = useState('');

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const days = new Date(year, month + 1, 0).getDate();
    return Array.from({ length: days }, (_, i) => i + 1);
  };

  const getMonthName = (date: Date) => {
    return date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  };

  const toggleCompletion = (habitId: number, day: number) => {
    const key = `${habitId}-${currentMonth.getMonth()}-${currentMonth.getFullYear()}-${day}`;
    setCompletions(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const isCompleted = (habitId: number, day: number) => {
    const key = `${habitId}-${currentMonth.getMonth()}-${currentMonth.getFullYear()}-${day}`;
    return completions[key] || false;
  };

  const getCompletionRate = (habitId: number) => {
    const days = getDaysInMonth(currentMonth);
    const completed = days.filter(day => isCompleted(habitId, day)).length;
    return Math.round((completed / days.length) * 100);
  };

  const getMonthlyStats = () => {
    const days = getDaysInMonth(currentMonth);
    let totalCompleted = 0;
    let totalPossible = habits.length * days.length;
    
    habits.forEach(habit => {
      days.forEach(day => {
        if (isCompleted(habit.id, day)) totalCompleted++;
      });
    });
    
    return Math.round((totalCompleted / totalPossible) * 100);
  };

  const addHabit = () => {
    if (newHabitName.trim()) {
      const colors = ['#f87171', '#fb923c', '#fbbf24', '#a3e635', '#4ade80', '#2dd4bf', '#38bdf8', '#818cf8', '#c084fc', '#e879f9'];
      const newHabit = {
        id: Date.now(),
        name: newHabitName,
        color: colors[habits.length % colors.length]
      };
      setHabits([...habits, newHabit]);
      setNewHabitName('');
      setShowAddHabit(false);
    }
  };

  const removeHabit = (habitId: number) => {
    setHabits(habits.filter(h => h.id !== habitId));
  };

  const days = getDaysInMonth(currentMonth);
  const monthlyProgress = getMonthlyStats();

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-orange-50 p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-rose-900 mb-2">Daily Habit Tracker</h1>
          <p className="text-rose-700 italic">Your habits will determine your future!</p>
        </div>

        {/* Stats Card */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
              <Calendar className="text-rose-500" />
              {getMonthName(currentMonth)}
            </h2>
            <div className="flex gap-2">
              <button
                onClick={() => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1))}
                className="px-4 py-2 bg-rose-100 text-rose-700 rounded-lg hover:bg-rose-200 transition"
              >
                ← Prev
              </button>
              <button
                onClick={() => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1))}
                className="px-4 py-2 bg-rose-100 text-rose-700 rounded-lg hover:bg-rose-200 transition"
              >
                Next →
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-gradient-to-br from-rose-100 to-pink-100 rounded-xl p-4">
              <div className="flex items-center gap-2 mb-2">
                <Target className="text-rose-600" />
                <span className="text-sm font-medium text-rose-700">Monthly Progress</span>
              </div>
              <div className="text-3xl font-bold text-rose-900">{monthlyProgress}%</div>
            </div>

            <div className="bg-gradient-to-br from-orange-100 to-amber-100 rounded-xl p-4">
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp className="text-orange-600" />
                <span className="text-sm font-medium text-orange-700">Active Habits</span>
              </div>
              <div className="text-3xl font-bold text-orange-900">{habits.length}</div>
            </div>

            <div className="bg-gradient-to-br from-green-100 to-emerald-100 rounded-xl p-4">
              <div className="flex items-center gap-2 mb-2">
                <Award className="text-green-600" />
                <span className="text-sm font-medium text-green-700">Days in Month</span>
              </div>
              <div className="text-3xl font-bold text-green-900">{days.length}</div>
            </div>
          </div>
        </div>

        {/* Tracker Grid */}
        <div className="bg-white rounded-2xl shadow-lg p-6 overflow-x-auto">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-bold text-gray-800">Track Your Habits</h3>
            <button
              onClick={() => setShowAddHabit(true)}
              className="flex items-center gap-2 px-4 py-2 bg-rose-500 text-white rounded-lg hover:bg-rose-600 transition"
            >
              <Plus size={20} />
              Add Habit
            </button>
          </div>

          {showAddHabit && (
            <div className="mb-4 flex gap-2">
              <input
                type="text"
                value={newHabitName}
                onChange={(e) => setNewHabitName(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && addHabit()}
                placeholder="Enter habit name..."
                className="flex-1 px-4 py-2 border-2 border-rose-200 rounded-lg focus:outline-none focus:border-rose-500"
              />
              <button
                onClick={addHabit}
                className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600"
              >
                Add
              </button>
              <button
                onClick={() => {
                  setShowAddHabit(false);
                  setNewHabitName('');
                }}
                className="px-4 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400"
              >
                Cancel
              </button>
            </div>
          )}

          <div className="min-w-max">
            {/* Days header */}
            <div className="flex gap-1 mb-2">
              <div className="w-48 flex-shrink-0"></div>
              {days.map(day => (
                <div
                  key={day}
                  className="w-8 h-8 flex items-center justify-center text-xs font-semibold text-gray-600"
                >
                  {day}
                </div>
              ))}
              <div className="w-20 ml-2 text-xs font-semibold text-gray-600 flex items-center justify-center">
                Progress
              </div>
            </div>

            {/* Habit rows */}
            {habits.map(habit => (
              <div key={habit.id} className="flex gap-1 mb-1 items-center hover:bg-gray-50 rounded-lg py-1">
                <div className="w-48 flex-shrink-0 flex items-center gap-2 px-2">
                  <div
                    className="w-3 h-3 rounded-full flex-shrink-0"
                    style={{ backgroundColor: habit.color }}
                  ></div>
                  <span className="text-sm font-medium text-gray-700 truncate">{habit.name}</span>
                  <button
                    onClick={() => removeHabit(habit.id)}
                    className="ml-auto text-gray-400 hover:text-red-500"
                  >
                    <X size={16} />
                  </button>
                </div>
                {days.map(day => (
                  <button
                    key={day}
                    onClick={() => toggleCompletion(habit.id, day)}
                    className={`w-8 h-8 rounded border-2 transition-all ${
                      isCompleted(habit.id, day)
                        ? 'border-transparent shadow-sm'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                    style={{
                      backgroundColor: isCompleted(habit.id, day) ? habit.color + '40' : 'transparent'
                    }}
                  >
                    {isCompleted(habit.id, day) && (
                      <Check size={16} className="mx-auto" style={{ color: habit.color }} />
                    )}
                  </button>
                ))}
                <div className="w-20 ml-2 flex items-center justify-center">
                  <div className="text-sm font-bold" style={{ color: habit.color }}>
                    {getCompletionRate(habit.id)}%
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Legend */}
        <div className="mt-6 text-center text-sm text-gray-600">
          <p>Click on any day to mark a habit as complete. Your progress is calculated automatically!</p>
        </div>
      </div>
    </div>
  );
}
