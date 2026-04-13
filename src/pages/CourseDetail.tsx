import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Book, Clock, Video, FileText, CheckCircle, ChevronLeft } from "lucide-react";

export default function CourseDetail() {
  const { id } = useParams<{ id: string }>();
  const [activeLesson, setActiveLesson] = useState(0);

  useEffect(() => {
    document.title = "课程详情 - 数据分析学习平台";
  }, []);

  // 模拟课程数据
  const courseData = {
    id: id,
    title: "模块二：Pandas数据清洗与预处理",
    duration: 8,
    description: "学习Pandas核心数据结构，掌握数据缺失值、重复值、异常值处理，以及数据类型转换与列操作",
    lessons: [
      {
        id: "1",
        title: "Pandas核心数据结构（Series、DataFrame）",
        type: "video",
        content: "本章节介绍Pandas的两种核心数据结构：Series和DataFrame，包括它们的创建、基本操作和常用方法。"
      },
      {
        id: "2",
        title: "数据缺失值、重复值、异常值处理",
        type: "video",
        content: "学习如何识别和处理数据中的缺失值、重复值和异常值，确保数据质量。"
      },
      {
        id: "3",
        title: "数据类型转换与列操作",
        type: "video",
        content: "掌握数据类型转换的方法，以及如何对DataFrame的列进行各种操作。"
      },
      {
        id: "4",
        title: "多表合并与连接（merge、concat）",
        type: "video",
        content: "学习如何使用merge和concat函数进行多表合并与连接操作。"
      },
      {
        id: "5",
        title: "实训：用户订单数据清洗与规整",
        type: "exercise",
        content: "通过实际案例，练习使用Pandas进行用户订单数据的清洗与规整。"
      }
    ],
    progress: 20
  };

  return (
    <div className="space-y-6">
      {/* 面包屑导航 */}
      <div className="flex items-center text-sm">
        <Link to="/" className="text-blue-600 hover:underline">首页</Link>
        <span className="mx-2">/</span>
        <Link to="/courses" className="text-blue-600 hover:underline">课程中心</Link>
        <span className="mx-2">/</span>
        <span className="text-gray-600">{courseData.title}</span>
      </div>

      {/* 课程头部信息 */}
      <div className="bg-white rounded-lg shadow-md p-6 border border-gray-100">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-800 mb-2">{courseData.title}</h1>
            <div className="flex items-center space-x-4 text-sm text-gray-500">
              <div className="flex items-center">
                <Clock className="h-4 w-4 mr-1" />
                <span>{courseData.duration}学时</span>
              </div>
              <div className="flex items-center">
                <CheckCircle className="h-4 w-4 mr-1 text-green-500" />
                <span>已完成 {courseData.progress}%</span>
              </div>
            </div>
          </div>
          <Link to="/exercises" className="mt-4 md:mt-0 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
            开始练习
          </Link>
        </div>
        <p className="text-gray-600 mb-4">{courseData.description}</p>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div 
            className="bg-blue-600 h-2 rounded-full" 
            style={{ width: `${courseData.progress}%` }}
          ></div>
        </div>
      </div>

      {/* 课程内容 */}
      <div className="flex flex-col lg:flex-row gap-6">
        {/* 左侧章节导航 */}
        <div className="lg:w-1/3">
          <div className="bg-white rounded-lg shadow-md p-4 border border-gray-100">
            <h2 className="text-lg font-semibold text-gray-800 mb-4">章节列表</h2>
            <div className="space-y-2">
              {courseData.lessons.map((lesson, index) => (
                <div
                  key={lesson.id}
                  className={`p-3 rounded-md cursor-pointer transition-colors ${activeLesson === index ? 'bg-blue-100 text-blue-700' : 'hover:bg-gray-100'}`}
                  onClick={() => setActiveLesson(index)}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      {lesson.type === "video" ? (
                        <Video className="h-4 w-4 mr-2" />
                      ) : (
                        <FileText className="h-4 w-4 mr-2" />
                      )}
                      <span>{lesson.title}</span>
                    </div>
                    <span className="text-xs bg-gray-200 px-2 py-1 rounded">{index + 1}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 右侧内容区域 */}
        <div className="lg:w-2/3">
          <div className="bg-white rounded-lg shadow-md p-6 border border-gray-100">
            <div className="flex items-center mb-4">
              <Link to="/courses" className="mr-4 text-gray-500 hover:text-gray-700">
                <ChevronLeft className="h-5 w-5" />
              </Link>
              <h2 className="text-xl font-semibold text-gray-800">
                {courseData.lessons[activeLesson].title}
              </h2>
            </div>
            
            {/* 视频播放器占位 */}
            {courseData.lessons[activeLesson].type === "video" && (
              <div className="mb-6">
                <div className="aspect-video bg-gray-100 rounded-lg flex items-center justify-center">
                  <Video className="h-12 w-12 text-gray-400" />
                </div>
              </div>
            )}
            
            {/* 内容 */}
            <div className="prose max-w-none">
              <p>{courseData.lessons[activeLesson].content}</p>
              
              {/* 代码示例 */}
              {activeLesson === 0 && (
                <div className="mt-4">
                  <h3 className="text-lg font-semibold mb-2">代码示例</h3>
                  <pre className="bg-gray-100 p-4 rounded-lg overflow-x-auto">
                    <code>{`import pandas as pd

# 创建Series
s = pd.Series([1, 3, 5, np.nan, 6, 8])

# 创建DataFrame
df = pd.DataFrame({
    'A': [1, 2, 3, 4],
    'B': pd.Timestamp('20200101'),
    'C': pd.Series(1, index=list(range(4)), dtype='float32'),
    'D': np.array([3] * 4, dtype='int32'),
    'E': pd.Categorical(['test', 'train', 'test', 'train']),
    'F': 'foo'
})`}</code>
                  </pre>
                </div>
              )}
              
              {/* 练习链接 */}
              {courseData.lessons[activeLesson].type === "exercise" && (
                <div className="mt-6">
                  <Link to="/exercises/1" className="inline-block px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                    开始实训
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}