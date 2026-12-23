import { create } from 'zustand';
import { useAuthStore } from './authStore';

export type TaskStatus = 'OPEN' | 'MATCHED' | 'ACCEPTED' | 'IN_PROGRESS' | 'ARRIVED' | 'HANDOVER' | 'COMPLETED' | 'CANCELLED';

export interface Task {
  id: string;
  requester_id: string;
  requester_name: string;
  requester_trust: number;
  helper_id?: string;
  helper_name?: string;
  title: string;
  description: string;
  category: string;
  pickup_location: string;
  drop_location: string;
  estimated_minutes: number;
  reward: number; // 0 means "Just Help Me"
  urgency: string;
  status: TaskStatus;
  task_pin: string;
  zone_id: string;
  distance: string;
  created_at: Date;
}

interface TaskState {
  tasks: Task[];
  activeTask: Task | null;
  addTask: (task: Omit<Task, 'id' | 'status' | 'task_pin' | 'created_at' | 'distance' | 'requester_name' | 'requester_trust'>) => string;
  acceptTask: (taskId: string, helperId: string, helperName: string) => void;
  updateTaskStatus: (taskId: string, status: TaskStatus) => void;
  verifyPin: (taskId: string, pin: string) => boolean;
  cancelTask: (taskId: string) => void;
  setActiveTask: (taskId: string | null) => void;
}

const DEMO_TASKS: Task[] = [
  {
    id: 'task-1',
    requester_id: 'user-2',
    requester_name: 'Priya',
    requester_trust: 4.6,
    title: 'Print my assignment',
    description: 'Need 5 pages printed black and white. Will pay ₹30.',
    category: 'Printing',
    pickup_location: 'Library Print Shop',
    drop_location: 'Hostel Block B',
    estimated_minutes: 10,
    reward: 30,
    urgency: 'Now',
    status: 'OPEN',
    task_pin: '1234',
    zone_id: 'zone-1',
    distance: '350m',
    created_at: new Date(Date.now() - 1000 * 60 * 5)
  },
  {
    id: 'task-2',
    requester_id: 'user-3',
    requester_name: 'Arjun',
    requester_trust: 4.9,
    title: 'Pick up notebook',
    description: 'Forgot my notebook at the cafe, need someone to grab it.',
    category: 'Pickup',
    pickup_location: 'Campus Cafe',
    drop_location: 'Lecture Hall 2',
    estimated_minutes: 15,
    reward: 0,
    urgency: 'Within 30 minutes',
    status: 'OPEN',
    task_pin: '5678',
    zone_id: 'zone-1',
    distance: '800m',
    created_at: new Date(Date.now() - 1000 * 60 * 15)
  },
  {
    id: 'task-3',
    requester_id: 'user-4',
    requester_name: 'Neha',
    requester_trust: 4.2,
    title: 'Deliver documents',
    description: 'Urgent document delivery to the admin office.',
    category: 'Documents',
    pickup_location: 'Student Center',
    drop_location: 'Admin Building',
    estimated_minutes: 20,
    reward: 50,
    urgency: 'Now',
    status: 'OPEN',
    task_pin: '9012',
    zone_id: 'zone-1',
    distance: '1.2km',
    created_at: new Date(Date.now() - 1000 * 60 * 2)
  }
];

export const useTaskStore = create<TaskState>((set, get) => ({
  tasks: DEMO_TASKS,
  activeTask: null,
  
  addTask: (taskData) => {
    const authStore = useAuthStore.getState();
    const id = `task-${Date.now()}`;
    const newTask: Task = {
      ...taskData,
      id,
      requester_name: authStore.user?.name || 'Unknown',
      requester_trust: authStore.user?.trust_score || 0,
      status: 'OPEN',
      task_pin: Math.floor(1000 + Math.random() * 9000).toString(),
      created_at: new Date(),
      distance: '0m' // Current user's task
    };
    
    set((state) => ({ 
      tasks: [newTask, ...state.tasks],
      activeTask: newTask
    }));
    
    return id;
  },
  
  acceptTask: (taskId, helperId, helperName) => set((state) => {
    const updatedTasks = state.tasks.map(t => 
      t.id === taskId 
        ? { ...t, status: 'ACCEPTED' as TaskStatus, helper_id: helperId, helper_name: helperName } 
        : t
    );
    const active = updatedTasks.find(t => t.id === taskId) || null;
    return { tasks: updatedTasks, activeTask: active };
  }),
  
  updateTaskStatus: (taskId, status) => set((state) => {
    const updatedTasks = state.tasks.map(t => 
      t.id === taskId ? { ...t, status } : t
    );
    const active = updatedTasks.find(t => t.id === taskId) || null;
    return { tasks: updatedTasks, activeTask: active };
  }),
  
  verifyPin: (taskId, pin) => {
    const task = get().tasks.find(t => t.id === taskId);
    if (task && task.task_pin === pin) {
      get().updateTaskStatus(taskId, 'COMPLETED');
      return true;
    }
    return false;
  },
  
  cancelTask: (taskId) => set((state) => ({
    tasks: state.tasks.map(t => t.id === taskId ? { ...t, status: 'CANCELLED' } : t),
    activeTask: state.activeTask?.id === taskId ? null : state.activeTask
  })),

  setActiveTask: (taskId) => set((state) => ({
    activeTask: taskId ? state.tasks.find(t => t.id === taskId) || null : null
  }))
}));
