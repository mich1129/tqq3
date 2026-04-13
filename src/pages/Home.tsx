import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Book, Code, FileText, Award, ChevronRight } from "lucide-react";

export default function Home() {
  useEffect(() => {
    document.title = "首页 - 数据分析学习平台";
  }, []);

  // 课程模块数据
  const courseModules = [
    {
      id: "1",
      title: "数据分析概述",
      duration: "4学时",
      description: "了解数据分析的流程与框架，掌握常用分析方法",
      icon: <Book className="h-10 w-10 text-blue-500" />
    },
    {
      id: "2",
      title: "Pandas数据清洗与预处理",
      duration: "8学时",
      description: "学习Pandas核心数据结构，掌握数据清洗技巧",
      icon: <Code className="h-10 w-10 text-blue-500" />
    },
    {
      id: "3",
      title: "数据可视化与结果表达",
      duration: "10学时",
      description: "使用Matplotlib和Seaborn创建专业数据可视化",
      icon: <FileText className="h-10 w-10 text-blue-500" />
    },
    {
      id: "4",
      title: "时间序列分析基础",
      duration: "8学时",
      description: "学习时间索引与重采样，分析销售趋势",
      icon: <Award className="h-10 w-10 text-blue-500" />
    }
  ];

  // 成就数据
  const achievements = [
    {
      id: "1",
      name: "数据分析新手",
      description: "完成第一个数据分析练习",
      icon: "🏆"
    },
    {
      id: "2",
      name: "数据清洗大师",
      description: "完成10个数据清洗任务",
      icon: "🧹"
    },
    {
      id: "3",
      name: "可视化专家",
      description: "创建5个数据可视化项目",
      icon: "📊"
    },
    {
      id: "4",
      name: "预测分析师",
      description: "完成回归分析项目",
      icon: "🔮"
    }
  ];

  return (
    <div className="space-y-12">
      {/* 英雄区 */}
      <section className="relative bg-gradient-to-r from-blue-700 to-blue-500 text-white rounded-lg overflow-hidden shadow-xl">
        <div className="container mx-auto px-6 py-16 md:py-24 relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              掌握数据分析技能，开启职业新篇章
            </h1>
            <p className="text-xl mb-8 text-blue-100">
              为商务数据分析与应用专业学生打造的系统化学习平台，
              从基础到实战，全方位提升数据分析能力
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/courses" className="px-8 py-3 bg-white text-blue-700 font-semibold rounded-lg shadow-md hover:shadow-lg transition-all transform hover:-translate-y-1">
                开始学习
              </Link>
              <Link to="/exercises" className="px-8 py-3 bg-transparent border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:bg-opacity-10 transition-all">
                练习挑战
              </Link>
            </div>
          </div>
        </div>
        <div className="absolute right-0 bottom-0 opacity-10">
          <svg width="600" height="400" viewBox="0 0 600 400" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 0L600 400H0V0Z" fill="white"/>
            <path d="M100 100L500 300H100V100Z" fill="white"/>
            <path d="M200 200L400 280H200V200Z" fill="white"/>
          </svg>
        </div>
      </section>

      {/* 课程概览 */}
      <section>
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold text-gray-800">课程模块</h2>
          <Link to="/courses" className="flex items-center text-blue-600 hover:text-blue-800 font-medium">
            查看全部 <ChevronRight className="ml-1 h-5 w-5" />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {courseModules.map((module) => (
            <Link to={`/courses/${module.id}`} key={module.id}>
              <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-all transform hover:-translate-y-1 border border-gray-100">
                <div className="mb-4">{module.icon}</div>
                <h3 className="text-xl font-semibold mb-2 text-gray-800">{module.title}</h3>
                <p className="text-gray-600 mb-4">{module.description}</p>
                <div className="flex items-center text-sm text-gray-500">
                  <span>{module.duration}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 学习路径 */}
      <section className="bg-white rounded-lg shadow-md p-8 border border-gray-100">
        <h2 className="text-3xl font-bold text-gray-800 mb-6">学习路径</h2>
        <div className="relative">
          {/* 路径线 */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-blue-200"></div>
          
          {/* 路径步骤 */}
          <div className="space-y-8">
            <div className="flex">
              <div className="relative">
                <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center z-10">
                  <span className="text-blue-600 font-bold text-xl">1</span>
                </div>
              </div>
              <div className="ml-8">
                <h3 className="text-xl font-semibold text-gray-800 mb-2">基础阶段</h3>
                <p className="text-gray-600">学习数据分析概述和Pandas数据清洗，掌握基础技能</p>
              </div>
            </div>
            
            <div className="flex">
              <div className="relative">
                <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center z-10">
                  <span className="text-blue-600 font-bold text-xl">2</span>
                </div>
              </div>
              <div className="ml-8">
                <h3 className="text-xl font-semibold text-gray-800 mb-2">进阶阶段</h3>
                <p className="text-gray-600">学习数据可视化、时间序列分析和预测模型</p>
              </div>
            </div>
            
            <div className="flex">
              <div className="relative">
                <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center z-10">
                  <span className="text-blue-600 font-bold text-xl">3</span>
                </div>
              </div>
              <div className="ml-8">
                <h3 className="text-xl font-semibold text-gray-800 mb-2">实战阶段</h3>
                <p className="text-gray-600">完成电商运营数据分析报告，综合应用所学技能</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 成就展示 */}
      <section>
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold text-gray-800">成就系统</h2>
          <Link to="/profile" className="flex items-center text-blue-600 hover:text-blue-800 font-medium">
            查看我的成就 <ChevronRight className="ml-1 h-5 w-5" />
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {achievements.map((achievement) => (
            <div key={achievement.id} className="bg-white rounded-lg shadow-md p-6 text-center border border-gray-100">
              <div className="text-4xl mb-4">{achievement.icon}</div>
              <h3 className="text-lg font-semibold mb-2 text-gray-800">{achievement.name}</h3>
              <p className="text-sm text-gray-600">{achievement.description}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}