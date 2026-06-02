"use client"

import { motion } from "framer-motion"
import { 
  Play, Clock, BookOpen, Trophy, Target, Flame, 
  TrendingUp, Calendar, Bot, ArrowRight, Star
} from "lucide-react"

const stats = [
  { icon: BookOpen, label: "Courses in Progress", value: "4", color: "text-[#4F8CFF]", bg: "from-[#4F8CFF]/20 to-[#4F8CFF]/5" },
  { icon: Clock, label: "Hours Learned", value: "127", color: "text-[#8B5CF6]", bg: "from-[#8B5CF6]/20 to-[#8B5CF6]/5" },
  { icon: Trophy, label: "Achievements", value: "42", color: "text-[#F59E0B]", bg: "from-[#F59E0B]/20 to-[#F59E0B]/5" },
  { icon: Target, label: "Goals Completed", value: "18", color: "text-[#22C55E]", bg: "from-[#22C55E]/20 to-[#22C55E]/5" },
]

const continueLearning = [
  {
    id: 1,
    title: "Complete AI & Machine Learning Bootcamp",
    instructor: "Dr. Sarah Chen",
    progress: 68,
    nextLesson: "Neural Networks Fundamentals",
    duration: "45 min",
    thumbnail: "from-[#4F8CFF] to-[#8B5CF6]",
  },
  {
    id: 2,
    title: "Advanced React & Next.js Development",
    instructor: "Alex Thompson",
    progress: 42,
    nextLesson: "Server Components Deep Dive",
    duration: "32 min",
    thumbnail: "from-[#00D4FF] to-[#4F8CFF]",
  },
  {
    id: 3,
    title: "UI/UX Design Masterclass",
    instructor: "Jessica Liu",
    progress: 85,
    nextLesson: "Design Systems at Scale",
    duration: "28 min",
    thumbnail: "from-[#8B5CF6] to-[#EC4899]",
  },
]

const recommendations = [
  { title: "Data Science with Python", rating: 4.9, students: "45K", gradient: "from-[#22C55E] to-[#00D4FF]" },
  { title: "Cloud Architecture", rating: 4.8, students: "32K", gradient: "from-[#F59E0B] to-[#EF4444]" },
  { title: "Blockchain Fundamentals", rating: 4.7, students: "28K", gradient: "from-[#8B5CF6] to-[#4F8CFF]" },
]

const upcomingDeadlines = [
  { task: "Submit ML Project", course: "AI Bootcamp", due: "Tomorrow", urgent: true },
  { task: "Complete Quiz 5", course: "React Course", due: "3 days", urgent: false },
  { task: "Peer Review", course: "UX Design", due: "5 days", urgent: false },
]

export function DashboardContent() {
  return (
    <div className="p-6 space-y-6">
      {/* Welcome */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <h1 className="text-3xl font-bold text-white mb-2">Welcome back, John! 👋</h1>
        <p className="text-[#B6C2D9]">You&apos;re making great progress. Keep up the momentum!</p>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: i * 0.1 }}
            className="glass rounded-2xl p-5 hover:bg-white/[0.08] transition-colors"
          >
            <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.bg} flex items-center justify-center mb-4`}>
              <stat.icon className={`w-6 h-6 ${stat.color}`} />
            </div>
            <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
            <div className="text-sm text-[#B6C2D9]">{stat.label}</div>
          </motion.div>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Continue Learning - 2 columns */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-white">Continue Learning</h2>
            <button className="text-sm text-[#4F8CFF] hover:text-[#4F8CFF]/80 transition-colors flex items-center gap-1">
              View All <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="space-y-4">
            {continueLearning.map((course, i) => (
              <motion.div
                key={course.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 0.2 + i * 0.1 }}
                className="glass rounded-2xl p-4 hover:bg-white/[0.08] transition-all group cursor-pointer"
              >
                <div className="flex gap-4">
                  {/* Thumbnail */}
                  <div className={`w-32 h-20 rounded-xl bg-gradient-to-br ${course.thumbnail} flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform`}>
                    <Play className="w-8 h-8 text-white/80" />
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-white truncate group-hover:text-[#4F8CFF] transition-colors">
                      {course.title}
                    </h3>
                    <p className="text-sm text-[#B6C2D9] mb-2">{course.instructor}</p>
                    
                    {/* Progress Bar */}
                    <div className="flex items-center gap-3 mb-2">
                      <div className="flex-1 h-2 rounded-full bg-white/10 overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${course.progress}%` }}
                          transition={{ duration: 0.8, delay: 0.5 }}
                          className="h-full bg-gradient-to-r from-[#4F8CFF] to-[#8B5CF6] rounded-full"
                        />
                      </div>
                      <span className="text-sm text-[#B6C2D9]">{course.progress}%</span>
                    </div>

                    {/* Next Lesson */}
                    <div className="flex items-center gap-2 text-sm">
                      <span className="text-[#B6C2D9]">Next:</span>
                      <span className="text-white">{course.nextLesson}</span>
                      <span className="text-[#B6C2D9]">•</span>
                      <Clock className="w-4 h-4 text-[#B6C2D9]" />
                      <span className="text-[#B6C2D9]">{course.duration}</span>
                    </div>
                  </div>

                  {/* Play Button */}
                  <button className="w-12 h-12 rounded-xl bg-gradient-to-r from-[#4F8CFF] to-[#8B5CF6] flex items-center justify-center self-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <Play className="w-6 h-6 text-white fill-white" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* AI Suggestions */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: 0.3 }}
            className="glass rounded-2xl p-5"
          >
            <div className="flex items-center gap-2 mb-4">
              <Bot className="w-5 h-5 text-[#4F8CFF]" />
              <h3 className="font-semibold text-white">Nova Suggests</h3>
            </div>
            <p className="text-sm text-[#B6C2D9] mb-4">
              Based on your progress, you might enjoy these courses:
            </p>
            <div className="space-y-3">
              {recommendations.map((rec, i) => (
                <div key={rec.title} className="flex items-center gap-3 p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-colors cursor-pointer">
                  <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${rec.gradient}`} />
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium text-white truncate">{rec.title}</div>
                    <div className="flex items-center gap-2 text-xs text-[#B6C2D9]">
                      <Star className="w-3 h-3 text-[#F59E0B] fill-[#F59E0B]" />
                      {rec.rating} • {rec.students} students
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Upcoming Deadlines */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: 0.4 }}
            className="glass rounded-2xl p-5"
          >
            <div className="flex items-center gap-2 mb-4">
              <Calendar className="w-5 h-5 text-[#F59E0B]" />
              <h3 className="font-semibold text-white">Upcoming Deadlines</h3>
            </div>
            <div className="space-y-3">
              {upcomingDeadlines.map((deadline, i) => (
                <div key={deadline.task} className="flex items-center justify-between p-3 rounded-xl bg-white/5">
                  <div>
                    <div className="text-sm font-medium text-white">{deadline.task}</div>
                    <div className="text-xs text-[#B6C2D9]">{deadline.course}</div>
                  </div>
                  <span className={`px-2 py-1 rounded-lg text-xs font-medium ${
                    deadline.urgent 
                      ? 'bg-[#EF4444]/20 text-[#EF4444]' 
                      : 'bg-white/5 text-[#B6C2D9]'
                  }`}>
                    {deadline.due}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Weekly Activity */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: 0.5 }}
            className="glass rounded-2xl p-5"
          >
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp className="w-5 h-5 text-[#22C55E]" />
              <h3 className="font-semibold text-white">Weekly Activity</h3>
            </div>
            <div className="flex items-end justify-between h-24 gap-2">
              {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, i) => {
                const heights = [60, 80, 45, 90, 75, 30, 100]
                return (
                  <div key={day} className="flex-1 flex flex-col items-center gap-2">
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: `${heights[i]}%` }}
                      transition={{ duration: 0.4, delay: 0.6 + i * 0.1 }}
                      className={`w-full rounded-t-lg ${
                        i === 6 
                          ? 'bg-gradient-to-t from-[#4F8CFF] to-[#8B5CF6]' 
                          : 'bg-white/10'
                      }`}
                    />
                    <span className="text-xs text-[#B6C2D9]">{day}</span>
                  </div>
                )
              })}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Achievements Unlocked */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.6 }}
        className="glass rounded-2xl p-6"
      >
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <Trophy className="w-5 h-5 text-[#F59E0B]" />
            <h2 className="text-xl font-semibold text-white">Recent Achievements</h2>
          </div>
          <button className="text-sm text-[#4F8CFF] hover:text-[#4F8CFF]/80 transition-colors flex items-center gap-1">
            View All <ArrowRight className="w-4 h-4" />
          </button>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { name: "First Steps", icon: "🎯", desc: "Complete your first lesson", unlocked: true },
            { name: "Week Warrior", icon: "🔥", desc: "7 day learning streak", unlocked: true },
            { name: "Quiz Master", icon: "🧠", desc: "Score 100% on 5 quizzes", unlocked: true },
            { name: "Coding Ninja", icon: "⚡", desc: "Complete 50 coding challenges", unlocked: false },
          ].map((achievement, i) => (
            <div 
              key={achievement.name}
              className={`p-4 rounded-xl text-center ${
                achievement.unlocked 
                  ? 'bg-gradient-to-br from-[#F59E0B]/10 to-[#EF4444]/10 border border-[#F59E0B]/20' 
                  : 'bg-white/5 opacity-50'
              }`}
            >
              <div className="text-4xl mb-2">{achievement.icon}</div>
              <div className="font-medium text-white text-sm mb-1">{achievement.name}</div>
              <div className="text-xs text-[#B6C2D9]">{achievement.desc}</div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  )
}
