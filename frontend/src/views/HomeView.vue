<template>
  <div class="home-container">
    <!-- 顶部导航栏 -->
    <div class="navbar">
      <div class="navbar-content">
        <h1>📝 智能TodoList</h1>
        <div class="navbar-actions">
          <el-button
            :icon="themeStore.theme === 'light' ? Moon : Sunny"
            circle
            @click="themeStore.toggleTheme()"
            title="切换主题"
          />
          <el-dropdown @command="handleCommand">
            <el-button circle :icon="User" />
            <template #dropdown>
              <el-dropdown-menu>
                <el-dropdown-item disabled>
                  {{ authStore.user?.nickname }}
                </el-dropdown-item>
                <el-dropdown-item divided command="logout">
                  退出登录
                </el-dropdown-item>
              </el-dropdown-menu>
            </template>
          </el-dropdown>
        </div>
      </div>
    </div>

    <div class="main-content">
      <!-- 左侧边栏 -->
      <div class="sidebar">
        <el-card class="stats-card">
          <template #header>
            <span>📊 任务统计</span>
          </template>
          <div class="stats">
            <div class="stat-item">
              <span class="stat-label">总任务</span>
              <span class="stat-value">{{ statistics.total }}</span>
            </div>
            <div class="stat-item">
              <span class="stat-label">已完成</span>
              <span class="stat-value text-success">{{ statistics.completed }}</span>
            </div>
            <div class="stat-item">
              <span class="stat-label">进行中</span>
              <span class="stat-value text-warning">{{ statistics.pending }}</span>
            </div>
          </div>
        </el-card>

        <el-card class="ai-card">
          <template #header>
            <span>🤖 AI建议</span>
          </template>
          <el-button
            type="primary"
            :loading="aiLoading"
            @click="getAISuggestion"
            style="width: 100%; margin-bottom: 12px"
          >
            获取智能建议
          </el-button>
          <div v-if="aiSuggestion" class="ai-suggestion">
            {{ aiSuggestion }}
          </div>
          <div v-else class="ai-placeholder">
            点击按钮获取AI智能建议
          </div>
        </el-card>
      </div>

      <!-- 主要内容区 -->
      <div class="content-area">
        <!-- 添加任务 -->
        <el-card class="add-task-card">
          <el-form :model="newTask" inline>
            <el-form-item style="flex: 1">
              <el-input
                v-model="newTask.title"
                placeholder="添加新任务..."
                size="large"
                @keyup.enter="handleAddTask"
              >
                <template #prefix>✍️</template>
              </el-input>
            </el-form-item>
            <el-form-item>
              <el-select v-model="newTask.importance" placeholder="重要性" style="width: 100px">
                <el-option label="A" value="A" />
                <el-option label="B" value="B" />
                <el-option label="C" value="C" />
                <el-option label="D" value="D" />
              </el-select>
            </el-form-item>
            <el-form-item>
              <el-select v-model="newTask.urgency" placeholder="紧急度" style="width: 100px">
                <el-option label="1级" :value="1" />
                <el-option label="2级" :value="2" />
                <el-option label="3级" :value="3" />
                <el-option label="4级" :value="4" />
              </el-select>
            </el-form-item>
            <el-form-item>
              <el-button
                type="primary"
                size="large"
                @click="handleAddTask"
                :loading="addLoading"
              >
                添加
              </el-button>
            </el-form-item>
          </el-form>
        </el-card>

        <!-- 筛选和排序 -->
        <el-card class="filter-card">
          <el-space wrap>
            <el-radio-group v-model="filter.completed" @change="loadTasks">
              <el-radio-button :label="undefined">全部</el-radio-button>
              <el-radio-button :label="false">进行中</el-radio-button>
              <el-radio-button :label="true">已完成</el-radio-button>
            </el-radio-group>
            
            <el-select v-model="filter.sortBy" @change="loadTasks" style="width: 150px">
              <el-option label="按优先级" value="priority" />
              <el-option label="按截止日期" value="dueDate" />
              <el-option label="按创建时间" value="createdAt" />
            </el-select>
          </el-space>
        </el-card>

        <!-- 任务列表 -->
        <div class="tasks-list" v-loading="tasksStore.loading">
          <el-empty v-if="tasksStore.tasks.length === 0" description="暂无任务" />
          
          <TransitionGroup name="list" tag="div">
            <el-card
              v-for="task in tasksStore.tasks"
              :key="task.id"
              class="task-card"
              :class="{ completed: task.completed }"
            >
              <div class="task-content">
                <el-checkbox
                  :model-value="task.completed"
                  @change="toggleTaskComplete(task)"
                  size="large"
                />
                
                <div class="task-info">
                  <div class="task-title">
                    {{ task.title }}
                  </div>
                  <div class="task-meta">
                    <el-tag :type="getImportanceType(task.importance)" size="small">
                      {{ task.importance }}
                    </el-tag>
                    <el-tag type="info" size="small">
                      紧急度: {{ task.urgency }}
                    </el-tag>
                    <span class="task-date">
                      {{ formatDate(task.createdAt) }}
                    </span>
                  </div>
                </div>

                <div class="task-actions">
                  <el-button
                    :icon="Edit"
                    circle
                    size="small"
                    @click="handleEditTask(task)"
                  />
                  <el-button
                    :icon="Delete"
                    circle
                    size="small"
                    type="danger"
                    @click="handleDeleteTask(task.id)"
                  />
                </div>
              </div>
            </el-card>
          </TransitionGroup>
        </div>
      </div>
    </div>

    <!-- 编辑任务对话框 -->
    <el-dialog v-model="editDialogVisible" title="编辑任务" width="500px">
      <el-form :model="editingTask" label-width="80px">
        <el-form-item label="任务标题">
          <el-input v-model="editingTask.title" />
        </el-form-item>
        <el-form-item label="描述">
          <el-input v-model="editingTask.description" type="textarea" :rows="3" />
        </el-form-item>
        <el-form-item label="重要性">
          <el-select v-model="editingTask.importance">
            <el-option label="A - 最重要" value="A" />
            <el-option label="B - 重要" value="B" />
            <el-option label="C - 一般" value="C" />
            <el-option label="D - 不重要" value="D" />
          </el-select>
        </el-form-item>
        <el-form-item label="紧急程度">
          <el-select v-model="editingTask.urgency">
            <el-option label="1 - 非常紧急" :value="1" />
            <el-option label="2 - 紧急" :value="2" />
            <el-option label="3 - 一般" :value="3" />
            <el-option label="4 - 不紧急" :value="4" />
          </el-select>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="editDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleUpdateTask">保存</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Moon, Sunny, User, Edit, Delete } from '@element-plus/icons-vue'
import { useAuthStore } from '@/stores/auth'
import { useThemeStore } from '@/stores/theme'
import { useTasksStore } from '@/stores/tasks'
import api from '@/api'
import type { Task, CreateTaskDto } from '@/types'

const router = useRouter()
const authStore = useAuthStore()
const themeStore = useThemeStore()
const tasksStore = useTasksStore()

const statistics = reactive({
  total: 0,
  completed: 0,
  pending: 0,
})

const newTask = reactive<CreateTaskDto>({
  title: '',
  importance: 'C',
  urgency: 3,
})

const filter = reactive({
  completed: undefined as boolean | undefined,
  sortBy: 'priority',
})

const addLoading = ref(false)
const aiLoading = ref(false)
const aiSuggestion = ref('')

const editDialogVisible = ref(false)
const editingTask = ref<any>({})

onMounted(() => {
  loadTasks()
  loadStatistics()
})

async function loadTasks() {
  await tasksStore.fetchTasks(filter)
}

async function loadStatistics() {
  const stats = await tasksStore.getStatistics()
  Object.assign(statistics, stats)
}

async function handleAddTask() {
  if (!newTask.title.trim()) {
    ElMessage.warning('请输入任务标题')
    return
  }

  addLoading.value = true
  try {
    await tasksStore.createTask(newTask)
    newTask.title = ''
    newTask.importance = 'C'
    newTask.urgency = 3
    ElMessage.success('任务添加成功')
    loadStatistics()
  } finally {
    addLoading.value = false
  }
}

async function toggleTaskComplete(task: Task) {
  await tasksStore.updateTask(task.id, { completed: !task.completed })
  loadStatistics()
}

function handleEditTask(task: Task) {
  editingTask.value = { ...task }
  editDialogVisible.value = true
}

async function handleUpdateTask() {
  await tasksStore.updateTask(editingTask.value.id, editingTask.value)
  editDialogVisible.value = false
  ElMessage.success('任务更新成功')
}

async function handleDeleteTask(id: string) {
  try {
    await ElMessageBox.confirm('确定要删除这个任务吗？', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
    })
    
    await tasksStore.deleteTask(id)
    ElMessage.success('任务删除成功')
    loadStatistics()
  } catch {
    // 用户取消
  }
}

async function getAISuggestion() {
  aiLoading.value = true
  try {
    const response = await api.get('/ai/suggestion')
    aiSuggestion.value = response.data.suggestion
  } finally {
    aiLoading.value = false
  }
}

function handleCommand(command: string) {
  if (command === 'logout') {
    authStore.logout()
    router.push('/login')
  }
}

function getImportanceType(importance: string) {
  const typeMap: Record<string, any> = {
    A: 'danger',
    B: 'warning',
    C: 'success',
    D: 'info',
  }
  return typeMap[importance] || 'info'
}

function formatDate(dateString: string) {
  const date = new Date(dateString)
  const now = new Date()
  const diff = now.getTime() - date.getTime()
  
  const minutes = Math.floor(diff / 60000)
  const hours = Math.floor(diff / 3600000)
  const days = Math.floor(diff / 86400000)
  
  if (minutes < 1) return '刚刚'
  if (minutes < 60) return `${minutes}分钟前`
  if (hours < 24) return `${hours}小时前`
  if (days < 7) return `${days}天前`
  
  return date.toLocaleDateString('zh-CN')
}
</script>

<style scoped>
.home-container {
  min-height: 100vh;
}

.navbar {
  background: #fff;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
  padding: 0 24px;
}

.dark .navbar {
  background: #2a2a2a;
}

.navbar-content {
  max-width: 1400px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 64px;
}

.navbar h1 {
  margin: 0;
  font-size: 24px;
}

.navbar-actions {
  display: flex;
  gap: 12px;
}

.main-content {
  max-width: 1400px;
  margin: 24px auto;
  padding: 0 24px;
  display: flex;
  gap: 24px;
}

.sidebar {
  width: 300px;
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.stats {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.stat-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px;
  background: #f5f7fa;
  border-radius: 8px;
}

.dark .stat-item {
  background: #1a1a1a;
}

.stat-label {
  color: #909399;
  font-size: 14px;
}

.stat-value {
  font-size: 24px;
  font-weight: bold;
}

.text-success {
  color: #67c23a;
}

.text-warning {
  color: #e6a23c;
}

.ai-suggestion {
  padding: 12px;
  background: #f0f9ff;
  border-radius: 8px;
  white-space: pre-line;
  line-height: 1.6;
  font-size: 14px;
}

.dark .ai-suggestion {
  background: #1a2332;
}

.ai-placeholder {
  padding: 12px;
  color: #909399;
  text-align: center;
  font-size: 14px;
}

.content-area {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.add-task-card :deep(.el-card__body) {
  padding: 16px;
}

.add-task-card .el-form {
  display: flex;
  gap: 12px;
  width: 100%;
}

.filter-card :deep(.el-card__body) {
  padding: 16px;
}

.tasks-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.task-card {
  transition: all 0.3s;
}

.task-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.task-card.completed {
  opacity: 0.6;
}

.task-card.completed .task-title {
  text-decoration: line-through;
}

.task-content {
  display: flex;
  align-items: center;
  gap: 16px;
}

.task-info {
  flex: 1;
  min-width: 0;
}

.task-title {
  font-size: 16px;
  font-weight: 500;
  margin-bottom: 8px;
}

.task-meta {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.task-date {
  color: #909399;
  font-size: 12px;
}

.task-actions {
  display: flex;
  gap: 8px;
}

/* 列表动画 */
.list-enter-active,
.list-leave-active {
  transition: all 0.3s ease;
}

.list-enter-from {
  opacity: 0;
  transform: translateX(-30px);
}

.list-leave-to {
  opacity: 0;
  transform: translateX(30px);
}

@media (max-width: 768px) {
  .main-content {
    flex-direction: column;
  }
  
  .sidebar {
    width: 100%;
  }
}
</style>
