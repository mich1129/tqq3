import { useEffect } from "react";
import { User, Book, Award, BarChart2, Clock, CheckCircle } from "lucide-react";
import useAchievementStore from "@/store/achievementStore";
import useProgressStore from "@/store/progressStore";

export default function Profile() {
  useEffect(() => {
    document.title = "个人中心 - 数据分析学习平台";
  }, []);

  // 使用状态管理
  const achievements = useAchievementStore((state) => state.achievements);
  const courseProgress = useProgressStore((state) => state.courseProgress);

  // 模拟用户数据
  const userData = {
    name: "张三",
    email: "zhangsan@example.com",
    role: "学生",
    joinDate: "2026-02-01"
  };

  // 学习统计数据
  const learningStats = {
    totalCourses: 8,
    completedCourses: courseProgress.filter(p => p.progress === 100).length,
    totalExercises: 5,
    completedExercises: 1,
    totalAssessments: 4,
    completedAssessments: 0,
    totalLearningHours: 16
  };

  // 最近学习记录
  const recentActivities = [
    {
      id: "1",
      type: "课程学习",
      title: "模块二：Pandas数据清洗与预处理",
      progress: courseProgress.find(p => p.courseId === "2")?.progress || 0,
      timestamp: "2026-04-12 14:30"
    },
    {
      id: "2",
      type: "练习提交",
      title: "项目1：订单数据清洗与异常值检测",
      progress: 100,
      timestamp: "2026-04-11 10:15"
    },
    {
      id: "3",
      type: "课程学习",
      title: "模块一：数据分析概述",
      progress: courseProgress.find(p => p.courseId === "1")?.progress || 0,
      timestamp: "2026-04-10 09:45"
    }
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-800 mb-4">个人中心</h1>
        <p className="text-gray-600">
          查看你的学习进度、成就和统计数据
        </p>
      </div>

      {/* 用户信息卡片 */}
      <div className="bg-white rounded-lg shadow-md p-6 border border-gray-100">
        <div className="flex flex-col md:flex-row md:items-center">
          <div className="flex-shrink-0 mb-4 md:mb-0 md:mr-6">
            <div className="w-24 h-24 rounded-full bg-blue-100 flex items-center justify-center">
              <User className="h-12 w-12 text-blue-600" />
            </div>
          </div>
          <div className="flex-1">
            <h2 className="text-xl font-semibold text-gray-800 mb-2">{userData.name}</h2>
            <div className="flex flex-wrap gap-4 text-sm text-gray-600 mb-4">
              <div className="flex items-center">
                <User className="h-4 w-4 mr-1" />
                <span>{userData.email}</span>
              </div>
              <div className="flex items-center">
                <Book className="h-4 w-4 mr-1" />
                <span>{userData.role}</span>
              </div>
              <div className="flex items-center">
                <Clock className="h-4 w-4 mr-1" />
                <span>加入时间：{userData.joinDate}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 学习统计 */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow-md p-6 border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
            <Book className="h-5 w-5 mr-2 text-blue-600" />
            课程学习
          </h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-gray-600">总课程数</span>
              <span className="font-semibold">{learningStats.totalCourses}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">已完成课程</span>
              <span className="font-semibold text-green-600">{learningStats.completedCourses}</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
              <div 
                className="bg-blue-600 h-2 rounded-full" 
                style={{ width: `${(learningStats.completedCourses / learningStats.totalCourses) * 100}%` }}
              ></div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
            <BarChart2 className="h-5 w-5 mr-2 text-blue-600" />
            练习与测评
          </h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-gray-600">已完成练习</span>
              <span className="font-semibold text-green-600">{learningStats.completedExercises}/{learningStats.totalExercises}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">已完成测评</span>
              <span className="font-semibold text-green-600">{learningStats.completedAssessments}/{learningStats.totalAssessments}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">总学习时长</span>
              <span className="font-semibold">{learningStats.totalLearningHours}小时</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
            <Award className="h-5 w-5 mr-2 text-blue-600" />
            成就徽章
          </h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-gray-600">已获得徽章</span>
              <span className="font-semibold text-green-600">{achievements.length}</span>
            </div>
            <div className="flex space-x-2 mt-2">
              {achievements.map((achievement) => (
                <div key={achievement.id} className="w-12 h-12 rounded-full bg-yellow-100 flex items-center justify-center">
                  <span className="text-2xl">{achievement.icon}</span>
                </div>
              ))}
              {[...Array(3 - achievements.length)].map((_, index) => (
                <div key={index} className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center">
                  <Award className="h-6 w-6 text-gray-400" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 最近学习记录 */}
      <div className="bg-white rounded-lg shadow-md p-6 border border-gray-100">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">最近学习记录</h3>
        <div className="space-y-4">
          {recentActivities.map((activity) => (
            <div key={activity.id} className="flex items-center p-3 border-b border-gray-100">
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center mr-4">
                {activity.type === "课程学习" ? (
                  <Book className="h-5 w-5 text-blue-600" />
                ) : (
                  <CheckCircle className="h-5 w-5 text-blue-600" />
                )}
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-center">
                  <h4 className="font-medium text-gray-800">{activity.title}</h4>
                  <span className="text-sm text-gray-500">{activity.timestamp}</span>
                </div>
                <div className="flex items-center mt-1">
                  <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded mr-2">{activity.type}</span>
                  <div className="flex items-center text-sm text-gray-600">
                    <span>进度：{activity.progress}%</span>
                  </div>
                </div>
                {activity.progress < 100 && (
                  <div className="w-full bg-gray-200 rounded-full h-1.5 mt-2">
                    <div 
                      className="bg-blue-600 h-1.5 rounded-full" 
                      style={{ width: `${activity.progress}%` }}
                    ></div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 成就列表 */}
      <div className="bg-white rounded-lg shadow-md p-6 border border-gray-100">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">我的成就</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {achievements.map((achievement) => (
            <div key={achievement.id} className="flex items-start p-4 border border-gray-100 rounded-lg">
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-yellow-100 flex items-center justify-center mr-4">
                <span className="text-2xl">{achievement.icon}</span>
              </div>
              <div>
                <h4 className="font-medium text-gray-800 mb-1">{achievement.name}</h4>
                <p className="text-sm text-gray-600 mb-2">{achievement.description}</p>
                <span className="text-xs text-gray-500">获得时间：{achievement.earnedDate}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}