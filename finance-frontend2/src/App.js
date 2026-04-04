import React, { useState } from 'react';
import { Layout, Menu, Typography, Tag, Button } from 'antd';
import { LogoutOutlined, DashboardOutlined, HistoryOutlined, SwapOutlined } from '@ant-design/icons';
import Auth from './components/Auth';
import Dashboard from './components/Dashboard';

const { Header, Sider, Content } = Layout;
const { Text } = Typography;

function App() {
  const [role, setRole] = useState(localStorage.getItem('role'));
  const [currentPage, setCurrentPage] = useState('dashboard');

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    setRole(null);
  };

  if (!role) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', backgroundColor: '#f0f2f5' }}>
        <Auth onLogin={setRole} />
      </div>
    );
  }

  const roleColor = role === 'ADMIN' ? 'volcano' : role === 'ANALYST' ? 'blue' : 'green';

  return (
    <Layout style={{ minHeight: '100vh' }}>
      {/* LEFT SIDE WINDOW */}
      <Sider width={250} style={{ background: '#001529', borderRight: '1px solid rgba(255,255,255,0.1)' }}>
        <div style={{ height: '64px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
          <SwapOutlined spin={false} style={{ color: '#fff', fontSize: '20px', marginRight: '10px' }} />
          <Text strong style={{ color: '#fff', fontSize: '18px' }}>FinanceOS</Text>
        </div>

        <Menu theme="dark" mode="inline" defaultSelectedKeys={['dashboard']} onClick={(e) => setCurrentPage(e.key)} style={{ background: 'transparent', border: 'none' }}>
          <Menu.Item key="dashboard" icon={<DashboardOutlined />}>Analytics</Menu.Item>
          <Menu.Item key="history" icon={<HistoryOutlined />}>Transaction History</Menu.Item>
        </Menu>

        <div style={{ position: 'absolute', bottom: '20px', width: '100%', padding: '0 20px', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '20px' }}>
          <Tag color={roleColor} style={{ marginBottom: '10px', width: '100%', textAlign: 'center' }}>{role}</Tag>
          <Button danger block icon={<LogoutOutlined />} onClick={handleLogout}>Logout</Button>
        </div>
      </Sider>

      {/* MAIN CONTENT AREA */}
      <Layout>
        <Header style={{ background: '#fff', padding: '0 24px', borderBottom: '1px solid #f0f0f0', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Text strong>{currentPage === 'dashboard' ? 'Command Center' : 'Full History'}</Text>
        </Header>

        <Content style={{ background: '#f0f2f5' }}>
          <Dashboard key={currentPage} page={currentPage} />
        </Content>
      </Layout>
    </Layout>
  );
}

export default App;