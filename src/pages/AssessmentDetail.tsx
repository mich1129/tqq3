import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import Editor from "@monaco-editor/react";
import { ChevronLeft, Clock, FileText, CheckCircle } from "lucide-react";

export default function AssessmentDetail() {
  const { id } = useParams<{ id: string }>();
  const [timeLeft, setTimeLeft] = useState(45 * 60); // 45分钟
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [code, setCode] = useState(`import pandas as pd
import numpy as np

# 问题1：处理缺失值
# TODO: 编写代码处理df中的缺失值

# 问题2：处理重复值
# TODO: 编写代码检测并删除重复值

# 问题3：处理异常值
# TODO: 编写代码识别并处理异常值`);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionResult, setSubmissionResult] = useState<{ success: boolean; score: number } | null>(null);

  useEffect(() => {
    document.title = "测评详情 - 数据分析学习平台";
  }, []);

  // 倒计时
  useEffect(() => {
    if (timeLeft > 0) {
      const timer = setInterval(() => {
        setTimeLeft(timeLeft - 1);
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [timeLeft]);

  // 模拟测评数据
  const assessmentData = {
    id: id,
    title: "单元测试：Pandas数据清洗",
    course: "模块二：Pandas数据清洗与预处理",
    type: "单元测试",
    duration: 45,
    maxScore: 100,
    description: "测试Pandas数据清洗与预处理的核心知识点",
    questions: [
      {
        id: "1",
        title: "问题1：处理缺失值",
        description: "请编写代码处理DataFrame中的缺失值，可以选择删除或填充的方式。",
        points: 30
      },
      {
        id: "2",
        title: "问题2：处理重复值",
        description: "请编写代码检测并删除DataFrame中的重复值。",
        points: 30
      },
      {
        id: "3",
        title: "问题3：处理异常值",
        description: "请编写代码识别并处理DataFrame中的异常值（例如：订单金额为负数）。",
        points: 40
      }
    ]
  };

  const handleSubmit = () => {
    setIsSubmitting(true);
    // 模拟提交过程
    setTimeout(() => {
      setSubmissionResult({ success: true, score: 85 });
      setIsSubmitting(false);
    }, 1500);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="space-y-6">
      {/* 面包屑导航 */}
      <div className="flex items-center justify-between text-sm">
        <div className="flex items-center">
          <Link to="/" className="text-blue-600 hover:underline">首页</Link>
          <span className="mx-2">/</span>
          <Link to="/assessments" className="text-blue-600 hover:underline">测评中心</Link>
          <span className="mx-2">/</span>
          <span className="text-gray-600">{assessmentData.title}</span>
        </div>
        <div className="flex items-center text-red-600 font-medium">
          <Clock className="h-4 w-4 mr-1" />
          <span>剩余时间：{formatTime(timeLeft)}</span>
        </div>
      </div>

      {/* 测评头部信息 */}
      <div className="bg-white rounded-lg shadow-md p-6 border border-gray-100">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-800 mb-2">{assessmentData.title}</h1>
            <div className="flex items-center space-x-4 text-sm text-gray-500">
              <div className="flex items-center">
                <FileText className="h-4 w-4 mr-1" />
                <span>{assessmentData.course}</span>
              </div>
              <div className="flex items-center">
                <Clock className="h-4 w-4 mr-1" />
                <span>考试时间：{assessmentData.duration}分钟</span>
              </div>
              <span className="px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                {assessmentData.type}
              </span>
            </div>
          </div>
          <div className="mt-4 md:mt-0">
            <span className="text-lg font-semibold text-gray-800">满分：{assessmentData.maxScore}分</span>
          </div>
        </div>
        <p className="text-gray-600">{assessmentData.description}</p>
      </div>

      {/* 测评内容 */}
      <div className="flex flex-col lg:flex-row gap-6">
        {/* 左侧题目导航 */}
        <div className="lg:w-1/4">
          <div className="bg-white rounded-lg shadow-md p-6 border border-gray-100">
            <h2 className="text-lg font-semibold text-gray-800 mb-4">题目列表</h2>
            <div className="space-y-2">
              {assessmentData.questions.map((question, index) => (
                <div
                  key={question.id}
                  className={`p-3 rounded-md cursor-pointer transition-colors ${currentQuestion === index ? 'bg-blue-100 text-blue-700' : 'hover:bg-gray-100'}`}
                  onClick={() => setCurrentQuestion(index)}
                >
                  <div className="flex justify-between">
                    <span>{question.title}</span>
                    <span className="text-xs bg-gray-200 px-2 py-1 rounded">{question.points}分</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6">
              <Link to="/assessments" className="inline-flex items-center text-blue-600 hover:text-blue-800">
                <ChevronLeft className="h-4 w-4 mr-1" />
                返回测评列表
              </Link>
            </div>
          </div>
        </div>

        {/* 右侧答题区域 */}
        <div className="lg:w-3/4">
          <div className="bg-white rounded-lg shadow-md p-6 border border-gray-100">
            <h2 className="text-lg font-semibold text-gray-800 mb-4">
              {assessmentData.questions[currentQuestion].title}
            </h2>
            <p className="text-gray-600 mb-6">
              {assessmentData.questions[currentQuestion].description}
            </p>
            
            <div className="mb-6">
              <Editor
                height="500px"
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
              <div className="mb-6 p-4 rounded-lg bg-green-100 text-green-800">
                <div className="flex items-start">
                  <CheckCircle className="h-5 w-5 mr-2 mt-0.5" />
                  <div>
                    <p className="font-medium">测评提交成功！</p>
                    <p>你的得分：{submissionResult.score}/{assessmentData.maxScore}</p>
                  </div>
                </div>
              </div>
            )}
            
            <div className="flex justify-between">
              <button
                onClick={() => setCurrentQuestion(Math.max(0, currentQuestion - 1))}
                disabled={currentQuestion === 0}
                className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                上一题
              </button>
              <div className="flex space-x-4">
                <button
                  onClick={() => setCurrentQuestion(Math.min(assessmentData.questions.length - 1, currentQuestion + 1))}
                  disabled={currentQuestion === assessmentData.questions.length - 1}
                  className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  下一题
                </button>
                <button
                  onClick={handleSubmit}
                  disabled={isSubmitting || !!submissionResult}
                  className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? "提交中..." : "提交测评"}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}