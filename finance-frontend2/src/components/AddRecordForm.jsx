import React, { useState } from 'react';
import { Button, Form, Input, Select, DatePicker, InputNumber, message } from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import { createRecord } from '../services/api';

export default function AddRecordForm({ onRecordAdded }) {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);

  const onFinish = async (values) => {
    setLoading(true);
    try {
      // Format date for Java LocalDate
      const payload = {
        ...values,
        date: values.date.format('YYYY-MM-DD')
      };
      await createRecord(payload);
      message.success('Financial record added successfully!');
      form.resetFields();
      onRecordAdded();
    } catch (err) {
      // This will now nicely show "Category is required" if they somehow bypass it
      const errorMsg = err.response?.data?.category || err.response?.data?.amount || err.response?.data?.date || "Failed to add record";
      message.error(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Form form={form} layout="inline" onFinish={onFinish} style={{ gap: '10px', flexWrap: 'wrap' }}>

      <Form.Item name="amount" rules={[{ required: true, message: 'Enter amount' }]}>
        <InputNumber prefix="$" placeholder="Amount" min={0.01} step={0.01} style={{ width: 130 }} />
      </Form.Item>

      <Form.Item name="type" initialValue="INCOME" rules={[{ required: true }]}>
        <Select style={{ width: 120 }}>
          <Select.Option value="INCOME">Income</Select.Option>
          <Select.Option value="EXPENSE">Expense</Select.Option>
        </Select>
      </Form.Item>

      {/* --- THE FIX: Changed Input to Select Dropdown --- */}
      <Form.Item name="category" rules={[{ required: true, message: 'Pick a category' }]}>
        <Select
          showSearch
          placeholder="Category"
          style={{ width: 160 }}
          options={[
            { value: 'Salary', label: '💰 Salary' },
            { value: 'Freelance', label: '💻 Freelance' },
            { value: 'Groceries', label: '🛒 Groceries' },
            { value: 'Rent', label: '🏠 Rent' },
            { value: 'Utilities', label: '💡 Utilities' },
            { value: 'Entertainment', label: '🎬 Entertainment' },
            { value: 'Travel', label: '✈️ Travel' },
            { value: 'Other', label: '📦 Other' },
          ]}
        />
      </Form.Item>
      {/* ----------------------------------------- */}

      <Form.Item name="date" rules={[{ required: true, message: 'Pick date' }]}>
        <DatePicker />
      </Form.Item>

      <Form.Item name="description">
        <Input placeholder="Note (optional)" style={{ width: 150 }} />
      </Form.Item>

      <Form.Item>
        <Button type="primary" htmlType="submit" loading={loading} icon={<PlusOutlined />} style={{ background: '#1890ff' }}>
          Add
        </Button>
      </Form.Item>
    </Form>
  );
}