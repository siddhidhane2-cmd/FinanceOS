import React, { useState, useEffect, useMemo } from 'react';
import { Card, Row, Col, Table, Tag, Progress, Divider, Segmented } from 'antd';
import { ArrowUpOutlined, ArrowDownOutlined, DollarOutlined, RobotOutlined, TrophyOutlined } from '@ant-design/icons';
import { PieChart, Pie, Cell, Tooltip, AreaChart, Area, XAxis, YAxis, CartesianGrid, ResponsiveContainer, ComposedChart, Bar, Line, Legend } from 'recharts';
import { motion } from 'framer-motion';
import CountUp from 'react-countup';
import { fetchDashboardSummary } from '../services/api';
import AddRecordForm from './AddRecordForm';
import AnimatedBackground from './AnimatedBackground';

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8', '#FF6666'];

// Currency Configs (Light/Dark/Color themes)
const CURRENCIES = {
  USD: { symbol: '$', rate: 1, primary: '#1890ff', gradient1: '#667eea', gradient2: '#764ba2', lightBg: 'rgba(24, 144, 255, 0.05)' },
  EUR: { symbol: '€', rate: 0.92, primary: '#faad14', gradient1: '#f093fb', gradient2: '#f5576c', lightBg: 'rgba(250, 173, 20, 0.05)' },
  GBP: { symbol: '£', rate: 0.79, primary: '#722ED1', gradient1: '#4facfe', gradient2: '#00f2fe', lightBg: 'rgba(114, 46, 209, 0.05)' },
  BTC: { symbol: '₿', rate: 0.0000145, primary: '#f7931a', gradient1: '#ff9a44', gradient2: '#fc6076', lightBg: 'rgba(247, 147, 26, 0.05)' }
};

export default function Dashboard({ page }) {
  const [data, setData] = useState(null);
  const [refreshKey, setRefreshKey] = useState(0);
  const [currency, setCurrency] = useState('USD');
  const role = localStorage.getItem('role');

  const currConfig = CURRENCIES[currency];

  useEffect(() => {
    fetchDashboardSummary().then(res => setData(res.data)).catch(() => {});
  }, [refreshKey]);

  const handleRecordAdded = () => setRefreshKey(prev => prev + 1);

  // Formatting helper
  const fmt = (val) => {
    const converted = val * currConfig.rate;
    return currency === 'BTC' ? converted.toFixed(8) : converted.toFixed(2);
  };

  const glassStyle = {
    backdropFilter: 'blur(16px)', backgroundColor: 'rgba(255, 255, 255, 0.8)',
    border: `1px solid ${currConfig.primary}22`, borderRadius: '16px',
    boxShadow: `0 8px 32px 0 ${currConfig.primary}11`
  };

  // Generate mock history for the History page
  const fullHistory = useMemo(() => {
    if (!data) return [];
    let hist = [...data.recentActivity];
    for(let i=0; i<15; i++) {
      hist.push({ id: 100+i, date: `2023-0${(i%9)+1}-${(i*3)%28+1}`, category: ['Salary', 'Food', 'Rent', 'Crypto'][i%4], type: i%3 === 0 ? 'INCOME' : 'EXPENSE', amount: Math.floor(Math.random()*2000)+100 });
    }
    return hist.sort((a,b) => b.date.localeCompare(a.date));
  }, [data]);

  // Graph data (Mocked past 6 months)
  const trendData = useMemo(() => {
    const months = ['Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan'];
    return months.map((month, i) => ({
      name: month,
      Income: i === 5 ? data?.totalIncome || 0 : Math.floor((data?.totalIncome || 4000) * (Math.random() * 0.4 + 0.8)),
      Expenses: i === 5 ? data?.totalExpenses || 0 : Math.floor((data?.totalExpenses || 2000) * (Math.random() * 0.4 + 0.8)),
      Benchmark: 4000,
    }));
  }, [data]);

  const savingsRate = data ? ((data.totalIncome - data.totalExpenses) / data.totalIncome) * 100 : 0;
  let healthScore = savingsRate >= 40 ? 95 : savingsRate >= 20 ? 75 : 50;
  let healthColor = savingsRate >= 40 ? '#52c41a' : savingsRate >= 20 ? '#faad14' : '#ff4d4f';

  const tableColumns = [
    { title: 'Date', dataIndex: 'date', key: 'date', sorter: (a, b) => a.date.localeCompare(b.date) },
    { title: 'Category', dataIndex: 'category', key: 'category', filters: [{text: 'Salary', value: 'Salary'}, {text: 'Freelance', value: 'Freelance'}], onFilter: (value, record) => record.category.includes(value) },
    { title: 'Type', dataIndex: 'type', key: 'type', render: (type) => <Tag color={type === 'INCOME' ? 'green' : 'volcano'}>{type}</Tag> },
    { title: `Amount (${currency})`, dataIndex: 'amount', key: 'amount', align: 'right', sorter: (a, b) => a.amount - b.amount, render: (amount) => <span style={{ fontWeight: 'bold', color: currConfig.primary }}>{currConfig.symbol}{fmt(amount)}</span> },
  ];

  if (!data) return <div style={{ textAlign: 'center', padding: '100px' }}>Fetching Data...</div>;

  // --- HISTORY PAGE VIEW ---
  if (page === 'history') {
    return (
      <>
        <AnimatedBackground />
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ position: 'relative', zIndex: 1, padding: '24px', maxWidth: '1200px', margin: '0 auto' }}>
          <Card style={glassStyle} title={<span style={{color: currConfig.primary}}>Full Transaction History</span>}>
            <Table
              dataSource={fullHistory}
              columns={tableColumns}
              pagination={{ pageSize: 8, showSizeChanger: true }}
              rowKey="id"
              scroll={{ x: 800 }}
            />
          </Card>
        </motion.div>
      </>
    );
  }

  // --- DASHBOARD PAGE VIEW ---
  return (
    <>
      <AnimatedBackground />
      <div style={{ position: 'relative', zIndex: 1, maxWidth: '1400px', margin: '0 auto', padding: '24px' }}>

        {/* TOP BAR: CURRENCY SWITCHER */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
          <h1 style={{ fontWeight: 800, letterSpacing: '-1px' }}>Analytics</h1>
          <Segmented
            options={[
              { label: '💰 USD', value: 'USD' },
              { label: '💶 EUR', value: 'EUR' },
              { label: '💷 GBP', value: 'GBP' },
              { label: '₿ BTC', value: 'BTC' }
            ]}
            value={currency}
            onChange={setCurrency}
            style={{ fontWeight: 'bold' }}
          />
        </div>

        {/* KPI CARDS (Dynamic Colors) */}
        <Row gutter={[24, 24]} style={{ marginBottom: '32px' }}>
          <Col xs={24} sm={8}>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} whileHover={{ y: -5 }}>
              <Card style={{ ...glassStyle, background: `linear-gradient(135deg, ${currConfig.gradient1}cc, ${currConfig.gradient2}cc)`, border: 'none' }}>
                <p style={{ color: 'rgba(255,255,255,0.9)', margin: 0 }}>Total Income</p>
                <h2 style={{ color: '#fff', margin: '10px 0' }}>{currConfig.symbol}<CountUp end={parseFloat(fmt(data.totalIncome))} decimals={currency==='BTC'?8:2} duration={1.5} /></h2>
                <ArrowUpOutlined style={{ color: '#fff' }} /> <span style={{ color: '#fff', fontSize: '12px' }}>+12%</span>
              </Card>
            </motion.div>
          </Col>
          <Col xs={24} sm={8}>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{delay:0.1}} whileHover={{ y: -5 }}>
              <Card style={{ ...glassStyle, background: '#fff' }}>
                <p style={{ margin: 0, color: '#666' }}>Total Expenses</p>
                <h2 style={{ margin: '10px 0', color: '#ff4d4f' }}>{currConfig.symbol}<CountUp end={parseFloat(fmt(data.totalExpenses))} decimals={currency==='BTC'?8:2} duration={1.5} /></h2>
                <ArrowDownOutlined style={{ color: '#ff4d4f' }} />
              </Card>
            </motion.div>
          </Col>
          <Col xs={24} sm={8}>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{delay:0.2}} whileHover={{ y: -5 }}>
              <Card style={{ ...glassStyle, background: currConfig.lightBg }}>
                <p style={{ margin: 0, color: '#666' }}>Net Balance</p>
                <h2 style={{ margin: '10px 0', color: currConfig.primary }}>{currConfig.symbol}<CountUp end={parseFloat(fmt(data.netBalance))} decimals={currency==='BTC'?8:2} duration={2} /></h2>
                <DollarOutlined style={{ color: currConfig.primary }} />
              </Card>
            </motion.div>
          </Col>
        </Row>

        {role === 'ADMIN' && (
          <motion.div initial={{opacity:0}} animate={{opacity:1}} style={{ marginBottom: '32px' }}>
            <Card style={{ ...glassStyle, borderLeft: `4px solid ${currConfig.primary}` }}><AddRecordForm onRecordAdded={handleRecordAdded} /></Card>
          </motion.div>
        )}

        {/* 6-MONTH TREND */}
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} style={{ marginBottom: '32px' }}>
          <Card style={glassStyle} title={<span style={{color: currConfig.primary}}>6-Month Trend ({currency})</span>}>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={trendData}>
                <defs>
                  <linearGradient id="colorU" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor={currConfig.primary} stopOpacity={0.4}/><stop offset="95%" stopColor={currConfig.primary} stopOpacity={0}/></linearGradient>
                  <linearGradient id="colorD" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#ff4d4f" stopOpacity={0.4}/><stop offset="95%" stopColor="#ff4d4f" stopOpacity={0}/></linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="name" />
                <YAxis tickFormatter={(v) => `${currConfig.symbol}${v}`} />
                <Tooltip formatter={(value) => `${currConfig.symbol}${value}`} />
                <Area type="monotone" dataKey="Income" stroke={currConfig.primary} fillOpacity={1} fill="url(#colorU)" />
                <Area type="monotone" dataKey="Expenses" stroke="#ff4d4f" fillOpacity={1} fill="url(#colorD)" />
              </AreaChart>
            </ResponsiveContainer>
          </Card>
        </motion.div>

        {/* TRANSACTIONS (LEFT) & AI (RIGHT) */}
        <Row gutter={[24, 24]} style={{ marginBottom: '32px' }}>
          <Col xs={24} lg={12}>
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }}>
              <Card style={glassStyle} title="Recent Transactions" bodyStyle={{ padding: 0 }}>
                <Table dataSource={data.recentActivity} columns={tableColumns} pagination={false} rowKey="id" size="small" />
              </Card>
            </motion.div>
          </Col>
          <Col xs={24} lg={12}>
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5 }}>
              <Card style={glassStyle} title={<span><RobotOutlined style={{color:'#722ED1'}} /> AI Forecast</span>}>
                <ResponsiveContainer width="100%" height={250}>
                  <ComposedChart data={[
                    {name:'Nov', Actual:3200, Predicted:3100}, {name:'Dec', Actual:4100, Predicted:4000},
                    {name:'Jan', Actual:data.totalExpenses, Predicted:data.totalExpenses*0.95},
                    {name:'Feb (AI)', Actual:null, Predicted:2800}, {name:'Mar (AI)', Actual:null, Predicted:3200}
                  ]}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="name" />
                    <YAxis tickFormatter={(v) => `${currConfig.symbol}${v}`} />
                    <Tooltip formatter={(value) => value ? `${currConfig.symbol}${value}` : 'N/A'} />
                    <Bar dataKey="Actual" fill={currConfig.primary} barSize={20} radius={[4, 4, 0, 0]} />
                    <Line type="monotone" dataKey="Predicted" stroke="#722ED1" strokeWidth={2} strokeDasharray="5 5" />
                  </ComposedChart>
                </ResponsiveContainer>
              </Card>
            </motion.div>
          </Col>
        </Row>

        {/* HEALTH & PIE */}
        <Row gutter={[24, 24]} style={{ paddingBottom: '40px' }}>
          <Col xs={24} lg={12}>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}>
              <Card style={glassStyle} title="Savings Health">
                <Progress type="dashboard" percent={Math.floor(savingsRate)} strokeColor={healthColor}
                  format={(p) => <><span style={{fontSize:'24px', fontWeight:'bold', color:healthColor}}>{p}%</span><br/><span style={{fontSize:'12px'}}>Saved</span></>}
                />
                <div style={{ marginTop: '15px', textAlign: 'center' }}>
                  <Tag color="red">Red: &lt;20%</Tag> <Tag color="gold">Yellow: 20-40%</Tag> <Tag color="green">Green: &gt;40%</Tag>
                </div>
              </Card>
            </motion.div>
          </Col>
          <Col xs={24} lg={12}>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }}>
              <Card style={glassStyle} title="Expense Distribution">
                <ResponsiveContainer width="100%" height={250}>
                  <PieChart>
                    <Pie data={Object.entries(data.categoryTotals || {}).map(([name, value]) => ({ name, value }))} cx="50%" cy="50%" innerRadius={50} outerRadius={90} paddingAngle={3} dataKey="value">
                      {Object.entries(data.categoryTotals || {}).map((entry, index) => (<Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />))}
                    </Pie>
                    <Tooltip formatter={(value) => `${currConfig.symbol}${value}`} />
                  </PieChart>
                </ResponsiveContainer>
              </Card>
            </motion.div>
          </Col>
        </Row>

      </div>
    </>
  );
}