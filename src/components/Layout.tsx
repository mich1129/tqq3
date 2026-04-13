import React, { ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Home, Book, Code, FileText, User, LogOut } from 'lucide-react';

interface LayoutProps {
  children: ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const location = useLocation();
  const [isSidebarOpen, setIsSidebarOpen] = React.useState(false);

  const navItems = [
    { path: '/', icon: Home, label: '首页' },
    { path: '/courses', icon: Book, label: '课程中心' },
    { path: '/exercises', icon: Code, label: '练习中心' },
    { path: '/assessments', icon: FileText, label: '测评中心' },
    { path: '/profile', icon: User, label: '个人中心' },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      {/* 顶部导航栏 */}
      <header className="bg-gradient-to-r from-blue-700 to-blue-500 text-white shadow-md">
        <div className="container mx-auto px-4 py-3 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <Book className="h-6 w-6" />
            <h1 className="text-xl font-bold">数据分析学习平台</h1>
          </div>
          <div className="hidden md:flex items-center space-x-6">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center space-x-1 px-3 py-2 rounded-md transition-colors ${location.pathname === item.path ? 'bg-white bg-opacity-20' : 'hover:bg-white hover:bg-opacity-10'}`}
              >
                <item.icon className="h-5 w-5" />
                <span>{item.label}</span>
              </Link>
            ))}
            <button className="flex items-center space-x-1 px-3 py-2 rounded-md hover:bg-white hover:bg-opacity-10">
              <LogOut className="h-5 w-5" />
              <span>退出</span>
            </button>
          </div>
          <button className="md:hidden" onClick={() => setIsSidebarOpen(!isSidebarOpen)}>
            {isSidebarOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </header>

      {/* 移动端侧边栏 */}
      {isSidebarOpen && (
        <div className="md:hidden fixed inset-0 bg-black bg-opacity-50 z-50">
          <div className="bg-white w-64 h-full p-4 shadow-lg">
            <div className="flex justify-between items-center mb-6">
              <div className="flex items-center space-x-2">
                <Book className="h-6 w-6 text-blue-600" />
                <h2 className="text-xl font-bold text-blue-600">数据分析学习平台</h2>
              </div>
              <button onClick={() => setIsSidebarOpen(false)}>
                <X className="h-6 w-6" />
              </button>
            </div>
            <nav className="space-y-2">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center space-x-3 px-4 py-2 rounded-md transition-colors ${location.pathname === item.path ? 'bg-blue-100 text-blue-700' : 'hover:bg-gray-100'}`}
                  onClick={() => setIsSidebarOpen(false)}
                >
                  <item.icon className="h-5 w-5" />
                  <span>{item.label}</span>
                </Link>
              ))}
              <div className="mt-6 pt-4 border-t">
                <button className="flex items-center space-x-3 px-4 py-2 rounded-md hover:bg-gray-100 w-full text-left">
                  <LogOut className="h-5 w-5" />
                  <span>退出</span>
                </button>
              </div>
            </nav>
          </div>
        </div>
      )}

      {/* 主内容区域 */}
      <main className="flex-1 container mx-auto px-4 py-6">
        {children}
      </main>

      {/* 页脚 */}
      <footer className="bg-gray-800 text-white py-6">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-4 md:mb-0">
              <div className="flex items-center space-x-2">
                <Book className="h-5 w-5" />
                <span className="font-bold text-lg">数据分析学习平台</span>
              </div>
              <p className="mt-2 text-gray-400 text-sm">为商务数据分析与应用专业学生提供系统化学习路径</p>
            </div>
            <div className="flex space-x-4">
              <Link to="/" className="hover:text-blue-300">首页</Link>
              <Link to="/courses" className="hover:text-blue-300">课程中心</Link>
              <Link to="/exercises" className="hover:text-blue-300">练习中心</Link>
              <Link to="/profile" className="hover:text-blue-300">个人中心</Link>
            </div>
          </div>
          <div className="mt-6 pt-6 border-t border-gray-700 text-center text-gray-400 text-sm">
            © 2026 数据分析学习平台 - 版权所有
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;