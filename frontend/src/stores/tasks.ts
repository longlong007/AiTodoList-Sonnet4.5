import { defineStore } from 'pinia'
import { ref } from 'vue'
import api from '@/api'
import type { Task, CreateTaskDto, UpdateTaskDto } from '@/types'

export const useTasksStore = defineStore('tasks', () => {
  const tasks = ref<Task[]>([])
  const loading = ref(false)

  async function fetchTasks(params?: any) {
    loading.value = true
    try {
      const response = await api.get('/tasks', { params })
      tasks.value = response.data
    } finally {
      loading.value = false
    }
  }

  async function createTask(taskDto: CreateTaskDto) {
    const response = await api.post('/tasks', taskDto)
    tasks.value.unshift(response.data)
    return response.data
  }

  async function updateTask(id: string, taskDto: UpdateTaskDto) {
    const response = await api.patch(`/tasks/${id}`, taskDto)
    const index = tasks.value.findIndex(t => t.id === id)
    if (index !== -1) {
      tasks.value[index] = response.data
    }
    return response.data
  }

  async function deleteTask(id: string) {
    await api.delete(`/tasks/${id}`)
    tasks.value = tasks.value.filter(t => t.id !== id)
  }

  async function getStatistics() {
    const response = await api.get('/tasks/statistics')
    return response.data
  }

  return {
    tasks,
    loading,
    fetchTasks,
    createTask,
    updateTask,
    deleteTask,
    getStatistics
  }
})
