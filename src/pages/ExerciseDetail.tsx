import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import Editor from "@monaco-editor/react";
import { ChevronLeft, Clock, BarChart2, CheckCircle } from "lucide-react";

export default function ExerciseDetail() {
  const { id } = useParams<{ id: string }>();
  const [code, setCode] = useState(`import pandas as pd
import numpy as np

# 读取数据
df = pd.read_csv('orders.csv')

# 查看数据基本信息
print(df.info())
print(df.head())

# 处理缺失值
# TODO: 补充代码

# 处理重复值
# TODO: 补充代码

# 处理异常值
# TODO: 补充代码

# 输出处理后的数据
print('处理后的数据:')
print(df.info())
print(df.head())`);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionResult, setSubmissionResult] = useState<{ success: boolean; message: string } | null>(null);

  useEffect(() => {
    document.title = "练习详情 - 数据分析学习平台";
  }, []);

  // 模拟练习数据
  const exerciseData = {
    id: id,
    title: "项目1：订单数据清洗与异常值检测",
    course: "模块二：Pandas数据清洗与预处理",
    difficulty: "中等",
    duration: 60,
    description: "使用Pandas对订单数据进行清洗，处理缺失值、重复值和异常值",
    instructions: [
      "1. 读取orders.csv文件",
      "2. 查看数据基本信息，识别缺失值",
      "3. 处理缺失值（可以选择删除或填充）",
      "4. 检测并处理重复值",
      "5. 识别并处理异常值（例如：订单金额为负数）",
      "6. 输出处理后的数据信息"
    ],
    hints: [
      "使用df.isnull().sum()查看缺失值情况",
      "使用df.dropna()删除缺失值，或使用df.fillna()填充缺失值",
      "使用df.duplicated()检测重复值",
      "使用df.drop_duplicates()删除重复值",
      "使用条件判断识别异常值"
    ]
  };

  const handleSubmit = () => {
    setIsSubmitting(true);
    // 模拟提交过程
    setTimeout(() => {
      setSubmissionResult({ success: true, message: "代码提交成功！你的实现正确地处理了数据清洗任务。" });
      setIsSubmitting(false);
    }, 1500);
  };

  return (
    <div className="space-y-6">
      {/* 面包屑导航 */}
      <div className="flex items-center text-sm">
        <Link to="/" className="text-blue-600 hover:underline">首页</Link>
        <span className="mx-2">/</span>
        <Link to="/exercises" className="text-blue-600 hover:underline">练习中心</Link>
        <span className="mx-2">/</span>
        <span className="text-gray-600">{exerciseData.title}</span>
      </div>

      {/* 练习头部信息 */}
      <div className="bg-white rounded-lg shadow-md p-6 border border-gray-100">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-800 mb-2">{exerciseData.title}</h1>
            <div className="flex items-center space-x-4 text-sm text-gray-500">
              <div className="flex items-center">
                <BarChart2 className="h-4 w-4 mr-1" />
                <span>{exerciseData.course}</span>
              </div>
              <div className="flex items-center">
                <Clock className="h-4 w-4 mr-1" />
                <span>预计完成时间：{exerciseData.duration}分钟</span>
              </div>
              <span className="px-3 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                {exerciseData.difficulty}
              </span>
            </div>
          </div>
        </div>
        <p className="text-gray-600 mb-4">{exerciseData.description}</p>
      </div>

      {/* 练习内容 */}
      <div className="flex flex-col lg:flex-row gap-6">
        {/* 左侧题目描述 */}
        <div className="lg:w-1/3">
          <div className="bg-white rounded-lg shadow-md p-6 border border-gray-100">
            <h2 className="text-lg font-semibold text-gray-800 mb-4">题目要求</h2>
            <ul className="list-disc list-inside space-y-2 text-gray-600">
              {exerciseData.instructions.map((instruction, index) => (
                <li key={index}>{instruction}</li>
              ))}
            </ul>

            <h2 className="text-lg font-semibold text-gray-800 mt-6 mb-4">提示</h2>
            <ul className="list-disc list-inside space-y-2 text-gray-600">
              {exerciseData.hints.map((hint, index) => (
                <li key={index}>{hint}</li>
              ))}
            </ul>

            <div className="mt-6">
              <Link to="/exercises" className="inline-flex items-center text-blue-600 hover:text-blue-800">
                <ChevronLeft className="h-4 w-4 mr-1" />
                返回练习列表
              </Link>
            </div>
          </div>
        </div>

        {/* 右侧代码编辑器 */}
        <div className="lg:w-2/3">
          <div className="bg-white rounded-lg shadow-md p-6 border border-gray-100">
            <h2 className="text-lg font-semibold text-gray-800 mb-4">代码编辑器</h2>
            <div className="mb-4">
              <Editor
                height="600px"
                language="python"
                value={code}
                onChange={(value) => setCode(value || "")}
                options={{
                  minimap: { enabled: false },
                  fontSize: 14,
                  tabSize: 4,
                  automaticLayout: true
                }}
              />
            </div>
            
            {/* 提交结果 */}
            {submissionResult && (
              <div className={`mb-4 p-4 rounded-lg ${submissionResult.success ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                <div className="flex items-start">
                  <CheckCircle className="h-5 w-5 mr-2 mt-0.5" />
                  <p>{submissionResult.message}</p>
                </div>
              </div>
            )}
            
            <div className="flex justify-end">
              <button
                onClick={handleSubmit}
                disabled={isSubmitting}
                className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
              >
                {isSubmitting ? "提交中..." : "提交代码"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}