import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Code, Clock, BarChart2, ChevronRight, CheckCircle } from "lucide-react";

export default function Exercises() {
  useEffect(() => {
    document.title = "练习中心 - 数据分析学习平台";
  }, []);

  // 练习数据
  const exercises = [
    {
      id: "1",
      title: "项目1：订单数据清洗与异常值检测",
      course: "模块二：Pandas数据清洗与预处理",
      difficulty: "中等",
      duration: 60,
      description: "使用Pandas对订单数据进行清洗，处理缺失值、重复值和异常值",
      status: "未完成"
    },
    {
      id: "2",
      title: "项目2：用户消费行为分组分析",
      course: "模块三：数据探索与分组分析",
      difficulty: "中等",
      duration: 90,
      description: "使用groupby和pivot_table对用户消费行为进行多维度分析",
      status: "未完成"
    },
    {
      id: "3",
      title: "项目3：销售数据可视化仪表板",
      course: "模块四：数据可视化与结果表达",
      difficulty: "困难",
      duration: 120,
      description: "使用Matplotlib和Seaborn创建销售数据可视化仪表板",
      status: "未完成"
    },
    {
      id: "4",
      title: "项目4：商品月度销售额趋势预测",
      course: "模块六：简单预测模型与分析方法",
      difficulty: "困难",
      duration: 120,
      description: "使用线性回归模型预测商品月度销售额趋势",
      status: "未完成"
    },
    {
      id: "5",
      title: "项目5：电商运营综合数据分析报告",
      course: "模块七：综合实战",
      difficulty: "困难",
      duration: 240,
      description: "完成一份完整的电商运营数据分析报告",
      status: "未完成"
    }
  ];

  // 难度标签颜色
  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "简单":
        return "bg-green-100 text-green-800";
      case "中等":
        return "bg-yellow-100 text-yellow-800";
      case "困难":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-800 mb-4">练习中心</h1>
        <p className="text-gray-600">
          通过实际项目练习，巩固所学的数据分析技能
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {exercises.map((exercise) => (
          <Link to={`/exercises/${exercise.id}`} key={exercise.id}>
            <div className="bg-white rounded-lg shadow-md overflow-hidden border border-gray-100 hover:shadow-lg transition-all">
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <h2 className="text-xl font-semibold text-gray-800">{exercise.title}</h2>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${getDifficultyColor(exercise.difficulty)}`}>
                    {exercise.difficulty}
                  </span>
                </div>
                <div className="flex items-center text-sm text-gray-500 mb-2">
                  <BarChart2 className="h-4 w-4 mr-1" />
                  <span>{exercise.course}</span>
                </div>
                <div className="flex items-center text-sm text-gray-500 mb-4">
                  <Clock className="h-4 w-4 mr-1" />
                  <span>预计完成时间：{exercise.duration}分钟</span>
                </div>
                <p className="text-gray-600 mb-4">{exercise.description}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    {exercise.status === "已完成" ? (
                      <CheckCircle className="h-5 w-5 text-green-500 mr-2" />
                    ) : (
                      <Code className="h-5 w-5 text-gray-400 mr-2" />
                    )}
                    <span className="text-sm">{exercise.status}</span>
                  </div>
                  <div className="flex items-center text-blue-600 font-medium">
                    开始练习 <ChevronRight className="ml-1 h-4 w-4" />
                  </div>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}