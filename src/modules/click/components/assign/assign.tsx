"use client"

import React, { useState } from 'react';
import { Modal, Button, Checkbox, Avatar, Select, Form, Input, Row, Col } from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import styles from './assign.module.scss';

const { Option } = Select;

const initialClerks = [
  { id: '1', name: 'Shaman', avatar: 'https://i.pravatar.cc/150?img=11' },
  { id: '2', name: 'Shaman', avatar: 'https://i.pravatar.cc/150?img=12' },
  { id: '3', name: 'Shaman', avatar: 'https://i.pravatar.cc/150?img=13' },
];

const AssignClerkModal = ({ open, onClose }) => {
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [selectedClerks, setSelectedClerks] = useState([]);
  const [addForm] = Form.useForm();

  const handleAssignPersonnel = () => {
    console.log('Assigned personnel IDs:', selectedClerks);
    onClose();
  };

  const handleAddClerkSubmit = (values) => {
    console.log('Added new clerk:', values);
    setIsAddOpen(false);
    addForm.resetFields();
  };

  return (
    <>
      {/* 1. ASSIGN AUTHORIZED PERSONNEL MODAL */}
      <Modal
        open={open}
        visible={open} /* Fixes compatibility for AntD v4 and v5 */
        onCancel={onClose}
        footer={null}
        width={600}
        className={styles.modalCustom}
        centered
        destroyOnClose
      >
        <div className={styles.modalHeader}>
          <div>
            <h3 className={styles.modalTitle}>Assign Authorized Personnel</h3>
            <p className={styles.modalSubtitle}>
              Select the person who is authorized to collect CTC document.
            </p>
          </div>
          <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={() => setIsAddOpen(true)}
            className={styles.addNewBtn}
          >
            Add New
          </Button>
        </div>

        <div className={styles.clerkList}>
          {initialClerks.map((clerk) => (
            <div key={clerk.id} className={styles.clerkItem}>
              <Checkbox
                onChange={(e) => {
                  if (e.target.checked) {
                    setSelectedClerks([...selectedClerks, clerk.id]);
                  } else {
                    setSelectedClerks(selectedClerks.filter((id) => id !== clerk.id));
                  }
                }}
              >
                <div className={styles.clerkInfo}>
                  <Avatar src={clerk.avatar} size={38} />
                  <span className={styles.clerkName}>{clerk.name}</span>
                </div>
              </Checkbox>
            </div>
          ))}
        </div>

        <div className={styles.moreClerksSection}>
          <label className={styles.sectionLabel}>More Clerks</label>
          <Select
            placeholder="Choose Clerks"
            className={styles.selectInput}
            style={{ width: '100%' }}
            allowClear
          >
            <Option value="clerk1">Clerk 1</Option>
            <Option value="clerk2">Clerk 2</Option>
          </Select>
        </div>

        <div className={styles.modalFooter}>
          <Button className={styles.cancelBtn} onClick={onClose}>
            Cancel
          </Button>
          <Button
            type="primary"
            className={styles.submitBtn}
            onClick={handleAssignPersonnel}
          >
            Assign Personnel
          </Button>
        </div>
      </Modal>

      {/* 2. ADD CLERK MODAL */}
      <Modal
        open={isAddOpen}
        visible={isAddOpen} /* Fixes compatibility for AntD v4 and v5 */
        onCancel={() => {
          setIsAddOpen(false);
          addForm.resetFields();
        }}
        footer={null}
        width={780}
        className={styles.modalCustom}
        centered
        destroyOnClose
      >
        <div className={styles.modalHeaderBlock}>
          <h3 className={styles.modalTitle}>Add Clerk</h3>
          <p className={styles.modalSubtitle}>
            Add a new authorized person by providing details
          </p>
        </div>

        <Form
          form={addForm}
          layout="vertical"
          onFinish={handleAddClerkSubmit}
          initialValues={{ clerkName: 'Gangadharan' }}
        >
          <Row gutter={20}>
            <Col span={12}>
              <Form.Item
                label={<span className={styles.fieldLabel}>Clerk Name *</span>}
                name="clerkName"
                rules={[{ required: true, message: 'Please enter clerk name' }]}
              >
                <Input placeholder="Gangadharan" className={styles.customInput} />
              </Form.Item>
            </Col>

            <Col span={12}>
              <Form.Item
                label={<span className={styles.fieldLabel}>Phone Number *</span>}
                name="phoneNumber"
                rules={[{ required: true, message: 'Please enter phone number' }]}
              >
                <Input
                  addonBefore={
                    <Select defaultValue="+91" style={{ width: 85 }} variant="borderless">
                      <Option value="+91">🇮🇳 +91</Option>
                      <Option value="+1">🇺🇸 +1</Option>
                    </Select>
                  }
                  placeholder="Enter phone number"
                  className={styles.phoneInputGroup}
                />
              </Form.Item>
            </Col>
          </Row>

          <Row gutter={20}>
            <Col span={12}>
              <Form.Item
                label={<span className={styles.fieldLabel}>Clerk ID *</span>}
                name="clerkId"
                rules={[{ required: true, message: 'Please enter clerk ID' }]}
              >
                <Input placeholder="Enter Clerk ID" className={styles.customInput} />
              </Form.Item>
            </Col>
          </Row>

          <div className={styles.modalFooter}>
            <Button
              className={styles.cancelBtn}
              onClick={() => {
                setIsAddOpen(false);
                addForm.resetFields();
              }}
            >
              Cancel
            </Button>
            <Button type="primary" htmlType="submit" className={styles.submitBtn}>
              Add Clerk
            </Button>
          </div>
        </Form>
      </Modal>
    </>
  );
};

export default AssignClerkModal;