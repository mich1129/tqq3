import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Book, Clock, BarChart2, ChevronRight } from "lucide-react";

export default function Courses() {
  useEffect(() => {
    document.title = "课程中心 - 数据分析学习平台";
  }, []);

  // 课程数据
  const courses = [
    {
      id: "1",
      title: "模块一：数据分析概述",
      duration: 4,
      description: "了解数据分析的流程与框架，掌握常用分析方法，了解数据分析师的职业能力要求",
      lessons: [
        "数据分析的流程与框架",
        "数据分析常用方法（描述性、诊断性、预测性、规范性）",
        "数据分析师常用工具与职业能力要求",
        "案例：电商销售数据分析任务拆解"
      ],
      progress: 0
    },
    {
      id: "2",
      title: "模块二：Pandas数据清洗与预处理",
      duration: 8,
      description: "学习Pandas核心数据结构，掌握数据缺失值、重复值、异常值处理，以及数据类型转换与列操作",
      lessons: [
        "Pandas核心数据结构（Series、DataFrame）",
        "数据缺失值、重复值、异常值处理",
        "数据类型转换与列操作",
        "多表合并与连接（merge、concat）",
        "实训：用户订单数据清洗与规整"
      ],
      progress: 0
    },
    {
      id: "3",
      title: "模块三：数据探索与分组分析",
      duration: 8,
      description: "学习描述性统计、分组聚合、多维度交叉分析等数据探索方法",
      lessons: [
        "描述性统计（mean、median、std、describe）",
        "分组聚合（groupby、agg、pivot_table）",
        "多维度交叉分析（crosstab）",
        "实训：销售数据多维度汇总与指标计算"
      ],
      progress: 0
    },
    {
      id: "4",
      title: "模块四：数据可视化与结果表达",
      duration: 10,
      description: "学习Matplotlib、Seaborn等可视化库，掌握商业报表中的可视化规范",
      lessons: [
        "Matplotlib基础语法与子图",
        "Seaborn统计图形（柱状图、箱线图、热力图、散点图）",
        "商业报表中的可视化规范",
        "动态图表入门（Plotly基础）",
        "实训：制作\"商品销售分析\"可视化看板"
      ],
      progress: 0
    },
    {
      id: "5",
      title: "模块五：时间序列分析基础",
      duration: 8,
      description: "学习时间索引与重采样、移动平均与趋势分析、环比同比计算等时间序列分析方法",
      lessons: [
        "时间索引与重采样",
        "移动平均与趋势分析",
        "环比、同比计算",
        "实训：零售数据月度销售趋势分析"
      ],
      progress: 0
    },
    {
      id: "6",
      title: "模块六：简单预测模型与分析方法",
      duration: 8,
      description: "学习相关分析、线性回归模型、模型评价等预测分析方法",
      lessons: [
        "相关分析与散点矩阵图",
        "线性回归模型（statsmodels / sklearn）",
        "模型评价（R²、MSE、MAE）",
        "实训：销量与价格、广告费用之间的回归分析"
      ],
      progress: 0
    },
    {
      id: "7",
      title: "模块七：综合实战：电商运营数据分析报告",
      duration: 8,
      description: "综合应用所学技能，完成完整的电商运营数据分析报告",
      lessons: [
        "数据清洗 → 探索分析 → 可视化 → 建模 → 结论",
        "输出完整的数据分析报告（PDF/HTML）",
        "小组汇报与互评"
      ],
      progress: 0
    },
    {
      id: "8",
      title: "模块八（机动/拓展）：进阶工具介绍",
      duration: 4,
      description: "介绍SQL在数据分析中的应用、Excel高级数据分析和数据分析自动化思路",
      lessons: [
        "SQL在数据分析中的应用回顾与提升",
        "Excel高级数据分析（补充场景）",
        "数据分析自动化思路（简单脚本）"
      ],
      progress: 0
    }
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-800 mb-4">课程中心</h1>
        <p className="text-gray-600">
          系统化学习数据分析全流程，从基础到实战，提升数据分析核心技能
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {courses.map((course) => (
          <Link to={`/courses/${course.id}`} key={course.id}>
            <div className="bg-white rounded-lg shadow-md overflow-hidden border border-gray-100 hover:shadow-lg transition-all">
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <h2 className="text-xl font-semibold text-gray-800">{course.title}</h2>
                  <div className="flex items-center text-sm text-gray-500">
                    <Clock className="h-4 w-4 mr-1" />
                    <span>{course.duration}学时</span>
                  </div>
                </div>
                <p className="text-gray-600 mb-4">{course.description}</p>
                <div className="mb-4">
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-500">学习进度</span>
                    <span className="text-gray-500">{course.progress}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-blue-600 h-2 rounded-full" 
                      style={{ width: `${course.progress}%` }}
                    ></div>
                  </div>
                </div>
                <div className="flex items-center text-blue-600 font-medium">
                  查看详情 <ChevronRight className="ml-1 h-4 w-4" />
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}