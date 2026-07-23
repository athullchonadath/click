import React from 'react';
import { Modal, Button, Row, Col, Typography, message } from 'antd';
import { CopyOutlined, CloseOutlined } from '@ant-design/icons';
import styles from './details-share.module.scss';

const { Title, Text } = Typography;

interface OrderDetail {
  label: string;
  value: string;
}

interface OrderDetailsShareModalProps {
  open: boolean;
  onClose: () => void;
}

const orderDetailsData: OrderDetail[] = [
  { label: 'APPLICANT', value: 'Laisamma George (Petitioner)' },
  { label: 'CASE NUMBER', value: 'WA 233/2024' },
  { label: 'CASE NAME', value: 'Laisamma George & Other vs State Of Kerala & Others' },
  { label: 'CNR NUMBER', value: 'KLHC010922112023' },
  { label: 'COURT ESTABLISHMENT', value: 'JFCM 1 District Court Thrissur' },
  { label: 'DOCUMENT TYPE', value: 'Certified True Copy - Judgment' },
  { label: 'ORDER NUMBER', value: '1/2026' },
  { label: 'ORDER DATE', value: '22-Feb-2026' },
];

const OrderDetailsShareModal: React.FC<OrderDetailsShareModalProps> = ({
  open,
  onClose,
}) => {
  const handleCopyDetails = async (): Promise<void> => {
    const formattedText = orderDetailsData
      .map((item) => `${item.label}: ${item.value}`)
      .join('\n');

    try {
      await navigator.clipboard.writeText(formattedText);
      message.success('Order details copied to clipboard!');
    } catch (error) {
      message.error('Failed to copy order details.');
      console.error('Copy failed:', error);
    }
  };

  return (
    <Modal
      open={open}
      onCancel={onClose}
      footer={null}
      closeIcon={null}
      width={720}
      className={styles.modalStyle}
      modalRender={(modal) => (
        <div
          style={{
            borderRadius: '24px',
            overflow: 'hidden',
            backgroundColor: '#ffffff',
            boxShadow: '0px 10px 30px rgba(0, 0, 0, 0.08)',
          }}
        >
          {modal}
        </div>
      )}
      styles={{
        body: { padding: '26px 20px' },
      }}
    >
      {/* Header Section */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '32px',
        }}
      >
        <Title
          level={2}
          style={{
            margin: 0,
            fontSize: '32px',
            fontWeight: 700,
            color: '#000000',
          }}
        >
          Order Details
        </Title>

        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <Button
            type="text"
            icon={<CopyOutlined style={{ fontSize: '16px' }} />}
            onClick={handleCopyDetails}
            style={{
              backgroundColor: '#f2f2f2',
              borderRadius: '8px',
              fontWeight: 600,
              fontSize: '14px',
              padding: '8px 16px',
              height: 'auto',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              color: '#1f1f1f',
            }}
          >
            Copy Details
          </Button>

          <Button
            type="text"
            icon={
              <CloseOutlined
                style={{ fontSize: '20px', color: '#1f1f1f' }}
              />
            }
            onClick={onClose}
            style={{
              padding: 0,
              width: '32px',
              height: '32px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          />
        </div>
      </div>

      {/* Details List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '22px' }}>
        {orderDetailsData.map((item, index) => (
          <Row key={index} align="top">
            <Col span={9}>
              <Text
                style={{
                  color: '#8C8C8C',
                  fontWeight: 600,
                  fontSize: '13px',
                  letterSpacing: '0.4px',
                  textTransform: 'uppercase',
                }}
              >
                {item.label}
              </Text>
            </Col>

            <Col span={15}>
              <Text
                style={{
                  color: '#000000',
                  fontWeight: 700,
                  fontSize: '15px',
                  lineHeight: '1.4',
                }}
              >
                {item.value}
              </Text>
            </Col>
          </Row>
        ))}
      </div>
    </Modal>
  );
};

export default OrderDetailsShareModal;
