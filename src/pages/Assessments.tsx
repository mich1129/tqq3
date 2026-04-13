import { useEffect } from "react";
import { Link } from "react-router-dom";
import { FileText, Clock, BarChart2, ChevronRight, CheckCircle } from "lucide-react";

export default function Assessments() {
  useEffect(() => {
    document.title = "测评中心 - 数据分析学习平台";
  }, []);

  // 测评数据
  const assessments = [
    {
      id: "1",
      title: "单元测试：Pandas数据清洗",
      course: "模块二：Pandas数据清洗与预处理",
      type: "单元测试",
      duration: 45,
      maxScore: 100,
      description: "测试Pandas数据清洗与预处理的核心知识点",
      status: "未完成"
    },
    {
      id: "2",
      title: "单元测试：数据可视化",
      course: "模块四：数据可视化与结果表达",
      type: "单元测试",
      duration: 60,
      maxScore: 100,
      description: "测试数据可视化的核心知识点和实践能力",
      status: "未完成"
    },
    {
      id: "3",
      title: "项目实训：电商运营数据分析",
      course: "模块七：综合实战",
      type: "项目实训",
      duration: 180,
      maxScore: 100,
      description: "完成电商运营数据分析报告，综合应用所学技能",
      status: "未完成"
    },
    {
      id: "4",
      title: "期末技能测试",
      course: "全课程",
      type: "综合测试",
      duration: 120,
      maxScore: 100,
      description: "综合测试数据分析全流程的核心技能",
      status: "未完成"
    }
  ];

  // 测评类型标签颜色
  const getTypeColor = (type: string) => {
    switch (type) {
      case "单元测试":
        return "bg-blue-100 text-blue-800";
      case "项目实训":
        return "bg-green-100 text-green-800";
      case "综合测试":
        return "bg-purple-100 text-purple-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-800 mb-4">测评中心</h1>
        <p className="text-gray-600">
          参与单元测试和项目实训，检验你的数据分析技能
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {assessments.map((assessment) => (
          <Link to={`/assessments/${assessment.id}`} key={assessment.id}>
            <div className="bg-white rounded-lg shadow-md overflow-hidden border border-gray-100 hover:shadow-lg transition-all">
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <h2 className="text-xl font-semibold text-gray-800">{assessment.title}</h2>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${getTypeColor(assessment.type)}`}>
                    {assessment.type}
                  </span>
                </div>
                <div className="flex items-center text-sm text-gray-500 mb-2">
                  <BarChart2 className="h-4 w-4 mr-1" />
                  <span>{assessment.course}</span>
                </div>
                <div className="flex items-center text-sm text-gray-500 mb-2">
                  <Clock className="h-4 w-4 mr-1" />
                  <span>考试时间：{assessment.duration}分钟</span>
                </div>
                <div className="flex items-center text-sm text-gray-500 mb-4">
                  <FileText className="h-4 w-4 mr-1" />
                  <span>满分：{assessment.maxScore}分</span>
                </div>
                <p className="text-gray-600 mb-4">{assessment.description}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    {assessment.status === "已完成" ? (
                      <CheckCircle className="h-5 w-5 text-green-500 mr-2" />
                    ) : (
                      <FileText className="h-5 w-5 text-gray-400 mr-2" />
                    )}
                    <span className="text-sm">{assessment.status}</span>
                  </div>
                  <div className="flex items-center text-blue-600 font-medium">
                    开始测评 <ChevronRight className="ml-1 h-4 w-4" />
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