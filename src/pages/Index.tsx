import { useMemo, useState } from 'react'
import {
  Bell,
  Calendar,
  CheckCircle2,
  ChevronRight,
  Inbox,
  Layers,
  Plus,
  Search,
  Sparkles,
  Star,
  Timer,
} from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Checkbox } from '@/components/ui/checkbox'
import { Input } from '@/components/ui/input'
import { Progress } from '@/components/ui/progress'
import { Separator } from '@/components/ui/separator'

const initialTasks = [
  {
    id: 't1',
    title: 'Finalize Q2 product brief and share with design team',
    project: 'Pulse Mobile',
    due: 'Today · 3:00 PM',
    priority: 'High',
    completed: false,
  },
  {
    id: 't2',
    title: 'Review analytics snapshot for onboarding funnel',
    project: 'Growth',
    due: 'Today · 5:30 PM',
    priority: 'Medium',
    completed: false,
  },
  {
    id: 't3',
    title: 'Send follow-up to vendor about contract renewal',
    project: 'Ops',
    due: 'Tomorrow · 9:00 AM',
    priority: 'Low',
    completed: false,
  },
  {
    id: 't4',
    title: 'Prepare agenda for leadership sync',
    project: 'Leadership',
    due: 'Thursday · 11:00 AM',
    priority: 'Medium',
    completed: true,
  },
]

const upcomingEvents = [
  {
    title: 'Design review · Pulse Mobile',
    time: 'Wed · 2:00 PM',
  },
  {
    title: 'Sprint retro · Growth',
    time: 'Fri · 10:00 AM',
  },
  {
    title: 'Client check-in · Northwind',
    time: 'Mon · 1:00 PM',
  },
]

const projects = [
  { name: 'Pulse Mobile', tasks: 12, color: 'bg-indigo-500' },
  { name: 'Growth', tasks: 7, color: 'bg-emerald-500' },
  { name: 'Ops', tasks: 4, color: 'bg-amber-500' },
  { name: 'Leadership', tasks: 3, color: 'bg-rose-500' },
]

const Index = () => {
  const [tasks, setTasks] = useState(initialTasks)
  const [filter, setFilter] = useState<'all' | 'active' | 'completed'>('all')
  const [newTask, setNewTask] = useState('')

  const totalTasks = tasks.length
  const completedTasks = tasks.filter((task) => task.completed).length
  const progressValue = totalTasks ? (completedTasks / totalTasks) * 100 : 0

  const filteredTasks = useMemo(() => {
    if (filter === 'active') {
      return tasks.filter((task) => !task.completed)
    }
    if (filter === 'completed') {
      return tasks.filter((task) => task.completed)
    }
    return tasks
  }, [filter, tasks])

  const handleToggle = (taskId: string) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === taskId ? { ...task, completed: !task.completed } : task
      )
    )
  }

  const handleAddTask = () => {
    if (!newTask.trim()) return
    const task = {
      id: `t${Date.now()}`,
      title: newTask,
      project: 'Inbox',
      due: 'Today · 6:00 PM',
      priority: 'Medium',
      completed: false,
    }
    setTasks((prev) => [task, ...prev])
    setNewTask('')
  }

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(99,107,255,0.08),_transparent_45%)]">
      <div className="mx-auto grid max-w-6xl gap-6 px-4 py-6 lg:grid-cols-[260px_1fr_320px]">
        <aside className="flex h-full flex-col gap-6">
          <Card className="border-0 bg-sidebar p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                  Workspace
                </p>
                <h1 className="text-2xl font-semibold text-foreground">Pulse Tasks</h1>
              </div>
              <Button size="icon" variant="secondary" className="rounded-full">
                <Bell className="h-4 w-4" />
              </Button>
            </div>
            <div className="mt-6 space-y-2 text-sm">
              {[
                { icon: Inbox, label: 'Inbox', count: 8, active: true },
                { icon: Calendar, label: 'Today', count: 5 },
                { icon: Star, label: 'Important', count: 2 },
                { icon: Layers, label: 'Upcoming', count: 12 },
              ].map((item) => (
                <button
                  key={item.label}
                  className={`flex w-full items-center justify-between rounded-xl px-3 py-2 transition ${
                    item.active
                      ? 'bg-primary/10 text-primary'
                      : 'text-muted-foreground hover:bg-primary/5 hover:text-foreground'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <item.icon className="h-4 w-4" />
                    {item.label}
                  </span>
                  <span className="text-xs font-semibold">{item.count}</span>
                </button>
              ))}
            </div>
            <Separator className="my-5" />
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold">Projects</p>
                <Button size="icon" variant="ghost" className="h-8 w-8">
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
              <div className="space-y-3">
                {projects.map((project) => (
                  <div
                    key={project.name}
                    className="flex items-center justify-between rounded-xl border border-border/60 bg-card/80 px-3 py-2"
                  >
                    <div className="flex items-center gap-2">
                      <span className={`h-2.5 w-2.5 rounded-full ${project.color}`} />
                      <span className="text-sm font-medium">{project.name}</span>
                    </div>
                    <span className="text-xs text-muted-foreground">{project.tasks} tasks</span>
                  </div>
                ))}
              </div>
            </div>
          </Card>
          <Card className="border-0 bg-card/90 p-5 shadow-sm">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-primary" />
              <p className="text-sm font-semibold">Focus mode</p>
            </div>
            <p className="mt-2 text-xs text-muted-foreground">
              Block 45 minutes to finish your top task. We will mute notifications and
              summarize progress.
            </p>
            <Button className="mt-4 w-full">Start focus session</Button>
          </Card>
        </aside>

        <main className="space-y-6">
          <Card className="border-0 bg-card/95 p-6 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                  Monday, March 2
                </p>
                <h2 className="text-3xl font-semibold text-foreground">Good afternoon, Mara</h2>
                <p className="mt-2 text-sm text-muted-foreground">
                  You have {totalTasks - completedTasks} tasks left for today. Keep the momentum
                  going.
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="secondary" className="gap-2">
                  <Search className="h-4 w-4" />
                  Search
                </Button>
                <Button className="gap-2">
                  <Plus className="h-4 w-4" />
                  New task
                </Button>
              </div>
            </div>
          </Card>

          <Card className="border-0 bg-card/95 p-6 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-xl font-semibold">Today priorities</h3>
                <p className="text-sm text-muted-foreground">Capture tasks, then focus on one at a time.</p>
              </div>
              <div className="flex gap-2">
                {['all', 'active', 'completed'].map((value) => (
                  <Button
                    key={value}
                    size="sm"
                    variant={filter === value ? 'default' : 'secondary'}
                    onClick={() => setFilter(value as 'all' | 'active' | 'completed')}
                  >
                    {value === 'all' ? 'All' : value === 'active' ? 'Active' : 'Completed'}
                  </Button>
                ))}
              </div>
            </div>

            <div className="mt-5 flex flex-col gap-3 rounded-2xl border border-dashed border-primary/30 bg-primary/5 p-4">
              <div className="flex items-center gap-2 text-sm font-semibold text-primary">
                <Plus className="h-4 w-4" />
                Quick add
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Input
                  placeholder="Add a new task for today"
                  value={newTask}
                  onChange={(event) => setNewTask(event.target.value)}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter') {
                      handleAddTask()
                    }
                  }}
                />
                <Button className="sm:w-32" onClick={handleAddTask}>
                  Add task
                </Button>
              </div>
            </div>

            <div className="mt-6 space-y-4">
              {filteredTasks.map((task) => (
                <div
                  key={task.id}
                  className="flex flex-col gap-4 rounded-2xl border border-border/70 bg-background px-4 py-3 shadow-sm sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex items-start gap-3">
                    <Checkbox
                      checked={task.completed}
                      onCheckedChange={() => handleToggle(task.id)}
                      className="mt-1"
                    />
                    <div>
                      <p
                        className={`text-sm font-semibold ${
                          task.completed ? 'text-muted-foreground line-through' : 'text-foreground'
                        }`}
                      >
                        {task.title}
                      </p>
                      <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Layers className="h-3.5 w-3.5" />
                          {task.project}
                        </span>
                        <span className="flex items-center gap-1">
                          <Timer className="h-3.5 w-3.5" />
                          {task.due}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge
                      variant="secondary"
                      className={`border border-transparent ${
                        task.priority === 'High'
                          ? 'bg-rose-100 text-rose-700'
                          : task.priority === 'Medium'
                          ? 'bg-amber-100 text-amber-700'
                          : 'bg-emerald-100 text-emerald-700'
                      }`}
                    >
                      {task.priority}
                    </Badge>
                    <Button variant="ghost" size="icon">
                      <ChevronRight className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </main>

        <aside className="space-y-6">
          <Card className="border-0 bg-card/95 p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">Daily progress</h3>
              <CheckCircle2 className="h-5 w-5 text-primary" />
            </div>
            <p className="mt-2 text-sm text-muted-foreground">
              {completedTasks} of {totalTasks} tasks completed
            </p>
            <Progress value={progressValue} className="mt-4 h-2" />
            <div className="mt-4 grid grid-cols-2 gap-3">
              <Card className="border border-border/60 p-3">
                <p className="text-xs text-muted-foreground">Time focus</p>
                <p className="mt-1 text-lg font-semibold">3h 10m</p>
              </Card>
              <Card className="border border-border/60 p-3">
                <p className="text-xs text-muted-foreground">Next break</p>
                <p className="mt-1 text-lg font-semibold">15 min</p>
              </Card>
            </div>
          </Card>

          <Card className="border-0 bg-card/95 p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">Upcoming schedule</h3>
              <Button variant="ghost" size="icon">
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
            <div className="mt-4 space-y-3">
              {upcomingEvents.map((event) => (
                <div
                  key={event.title}
                  className="rounded-xl border border-border/60 bg-background px-4 py-3"
                >
                  <p className="text-sm font-semibold text-foreground">{event.title}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{event.time}</p>
                </div>
              ))}
            </div>
          </Card>
        </aside>
      </div>
    </div>
  )
}

export default Index
