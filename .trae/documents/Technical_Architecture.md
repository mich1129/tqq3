## 1. 架构设计
```mermaid
graph TD
  A[前端应用] --> B[Supabase Auth]
  A --> C[Supabase Database]
  A --> D[Supabase Storage]
  A --> E[Code Editor]
  A --> F[Markdown Renderer]
  B --> G[用户认证]
  C --> H[课程数据]
  C --> I[用户数据]
  C --> J[练习数据]
  C --> K[测评数据]
  C --> L[成就数据]
  D --> M[课程资源]
  D --> N[用户提交]
```

## 2. 技术描述
- 前端：React@18 + TypeScript + Tailwind CSS + Vite
- 初始化工具：Vite-init
- 后端：Supabase (用于认证、数据库和存储)
- 数据库：Supabase (PostgreSQL)
- 代码编辑器：Monaco Editor
- 图标库：Lucide React
- 状态管理：Zustand
- 路由：React Router DOM

## 3. 路由定义
| 路由 | 用途 |
|-------|---------|
| / | 首页 |
| /courses | 课程中心 |
| /courses/:id | 课程详情页 |
| /exercises | 练习中心 |
| /exercises/:id | 练习详情页 |
| /assessments | 测评中心 |
| /assessments/:id | 测评详情页 |
| /profile | 个人中心 |
| /login | 登录页 |
| /register | 注册页 |

## 4. API定义
### 4.1 认证API
- 注册：`/auth/signup` (POST)
- 登录：`/auth/signin` (POST)
- 登出：`/auth/signout` (POST)

### 4.2 课程API
- 获取课程列表：`/courses` (GET)
- 获取课程详情：`/courses/:id` (GET)
- 更新学习进度：`/courses/:id/progress` (PUT)

### 4.3 练习API
- 获取练习列表：`/exercises` (GET)
- 获取练习详情：`/exercises/:id` (GET)
- 提交练习：`/exercises/:id/submit` (POST)

### 4.4 测评API
- 获取测评列表：`/assessments` (GET)
- 获取测评详情：`/assessments/:id` (GET)
- 提交测评：`/assessments/:id/submit` (POST)

### 4.5 成就API
- 获取成就列表：`/achievements` (GET)
- 获取用户成就：`/profile/achievements` (GET)

## 5. 数据模型
### 5.1 数据模型定义
```mermaid
erDiagram
  USER ||--o{ COURSE_PROGRESS : has
  USER ||--o{ EXERCISE_SUBMISSION : submits
  USER ||--o{ ASSESSMENT_SUBMISSION : submits
  USER ||--o{ ACHIEVEMENT : earns
  COURSE ||--o{ LESSON : contains
  COURSE ||--o{ EXERCISE : contains
  COURSE ||--o{ ASSESSMENT : contains
  LESSON ||--o{ RESOURCE : has
```

### 5.2 数据定义语言
#### 用户表
```sql
CREATE TABLE users (
  id UUID PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  role TEXT DEFAULT 'student',
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

GRANT SELECT ON users TO anon;
GRANT ALL PRIVILEGES ON users TO authenticated;
```

#### 课程表
```sql
CREATE TABLE courses (
  id UUID PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  duration INTEGER, -- 总学时
  level TEXT,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

GRANT SELECT ON courses TO anon;
GRANT ALL PRIVILEGES ON courses TO authenticated;
```

#### 章节表
```sql
CREATE TABLE lessons (
  id UUID PRIMARY KEY,
  course_id UUID REFERENCES courses(id),
  title TEXT NOT NULL,
  content TEXT,
  order_index INTEGER,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

GRANT SELECT ON lessons TO anon;
GRANT ALL PRIVILEGES ON lessons TO authenticated;
```

#### 练习表
```sql
CREATE TABLE exercises (
  id UUID PRIMARY KEY,
  course_id UUID REFERENCES courses(id),
  title TEXT NOT NULL,
  description TEXT,
  difficulty TEXT,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

GRANT SELECT ON exercises TO anon;
GRANT ALL PRIVILEGES ON exercises TO authenticated;
```

#### 测评表
```sql
CREATE TABLE assessments (
  id UUID PRIMARY KEY,
  course_id UUID REFERENCES courses(id),
  title TEXT NOT NULL,
  description TEXT,
  max_score INTEGER,
  time_limit INTEGER, -- 时间限制（分钟）
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

GRANT SELECT ON assessments TO anon;
GRANT ALL PRIVILEGES ON assessments TO authenticated;
```

#### 学习进度表
```sql
CREATE TABLE course_progress (
  id UUID PRIMARY KEY,
  user_id UUID REFERENCES users(id),
  course_id UUID REFERENCES courses(id),
  progress INTEGER DEFAULT 0, -- 进度百分比
  completed_lessons INTEGER DEFAULT 0,
  last_accessed TIMESTAMP DEFAULT NOW(),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

GRANT SELECT ON course_progress TO authenticated;
GRANT ALL PRIVILEGES ON course_progress TO authenticated;
```

#### 练习提交表
```sql
CREATE TABLE exercise_submissions (
  id UUID PRIMARY KEY,
  user_id UUID REFERENCES users(id),
  exercise_id UUID REFERENCES exercises(id),
  code TEXT,
  score INTEGER,
  feedback TEXT,
  submitted_at TIMESTAMP DEFAULT NOW()
);

GRANT SELECT ON exercise_submissions TO authenticated;
GRANT ALL PRIVILEGES ON exercise_submissions TO authenticated;
```

#### 测评提交表
```sql
CREATE TABLE assessment_submissions (
  id UUID PRIMARY KEY,
  user_id UUID REFERENCES users(id),
  assessment_id UUID REFERENCES assessments(id),
  score INTEGER,
  submitted_at TIMESTAMP DEFAULT NOW()
);

GRANT SELECT ON assessment_submissions TO authenticated;
GRANT ALL PRIVILEGES ON assessment_submissions TO authenticated;
```

#### 成就表
```sql
CREATE TABLE achievements (
  id UUID PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  icon TEXT,
  requirement TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

GRANT SELECT ON achievements TO anon;
GRANT ALL PRIVILEGES ON achievements TO authenticated;
```

#### 用户成就表
```sql
CREATE TABLE user_achievements (
  id UUID PRIMARY KEY,
  user_id UUID REFERENCES users(id),
  achievement_id UUID REFERENCES achievements(id),
  earned_at TIMESTAMP DEFAULT NOW()
);

GRANT SELECT ON user_achievements TO authenticated;
GRANT ALL PRIVILEGES ON user_achievements TO authenticated;
```

## 6. 部署策略
- 前端部署：Cloudflare Pages
- 后端服务：Supabase
- 静态资源：Cloudflare CDN
- 构建流程：GitHub Actions 自动构建部署

## 7. 性能优化
- 前端：使用Vite进行代码分割和懒加载
- 图片：使用WebP格式，实现响应式图片
- 缓存：合理使用浏览器缓存和Service Worker
- 数据库：为常用查询添加索引
- API：实现请求防抖和节流