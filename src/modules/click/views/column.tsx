"use client";

import { useState } from "react";
import {
  Table,
  Button,
  Select,
  Popover,
  Modal,
  Input,
  Tag,
  Tooltip,
  message,
} from "antd";
import {
  EyeOutlined,
  EditOutlined,
  DeleteOutlined,
  ShareAltOutlined,
  TagOutlined,
  CloseOutlined,
  DownOutlined,
  CheckOutlined,
} from "@ant-design/icons";
import type { ColumnsType } from "antd/es/table";
import Icons from "../../../themes/icons";
import AssignClerkModal from "../components/assign/assign";
import OrderDetailsModal from "../components/view-modal/view-modal";
import OrderDetailsShareModal from "../components/details-share/details-share";
import styles from "./orders-dashboard.module.scss";

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

type CaseStatus = "cancelled" | "order placed" | "payment completed";

interface CaseTag {
  id: string;
  name: string;
  color: string;
}

interface CaseRecord {
  key: string;
  id: number;
  userName: string;
  userPhone: string;
  caseRef: string;
  address: string;
  courtName: string;
  courtDistrict: string;
  productName: string;
  productSubtext?: string;
  productPrice: string;
  orderDate: string;
  orderTime: string;
  daysNotice: string | null;
  status: CaseStatus;
  tags: string[]; // tag IDs
  clerk: string | null;
}

export interface BuildColumnsProps {
  setIsModalOpenView: (open: boolean) => void;
}

// ---------------------------------------------------------------------------
// Static data
// ---------------------------------------------------------------------------

// Pre-defined color palette matching Figma Design
const TAG_COLORS: string[] = [
  "#6B8FA3", // Subscription Pending (Muted Blue)
  "#8FA88F", // Nakul (Muted Green)
  "#C27A6B", // Follow up (Terracotta)
  "#A39382", // Add Case (Taupe)
  "#C2A65A", // Aadhaar Verified (Muted Gold)
  "#9B8FAE", // Autopay Concern (Lavender)
  "#728799", // Background Check (Slate Blue)
  "#C18F8F", // Call Back (Rosy Pink)
  "#9AA1A8", // Case Added (Grayish)
  "#6F9A94", // Gouri (Teal)
  "#5C283B",
];

const INITIAL_TAGS: CaseTag[] = [
  { id: "1", name: "Subscription Pending", color: "#6B8FA3" },
  { id: "2", name: "Nakul", color: "#8FA88F" },
  { id: "3", name: "Follow up case for Details", color: "#C27A6B" },
  { id: "4", name: "Add Case", color: "#A39382" },
  { id: "5", name: "Aadhaar Verified", color: "#C2A65A" },
  { id: "6", name: "Autopay Concern", color: "#9B8FAE" },
  { id: "7", name: "Background Check for Case", color: "#728799" },
  { id: "8", name: "Call Back", color: "#C18F8F" },
  { id: "9", name: "Case Added", color: "#9AA1A8" },
  { id: "10", name: "Gouri", color: "#6F9A94" },
];

const INITIAL_CASES: CaseRecord[] = [
  {
    key: "1",
    id: 1,
    userName: "Soji Abraham",
    userPhone: "91 80861 65790",
    caseRef: "OP/000251/2026",
    address: "Soji Abraham, House #42, Kunnamkullam, Thrissur, Kerala - 680503",
    courtName: "Court Complex, Kunnamkullam",
    courtDistrict: "Thrissur",
    productName: "Judgement #584854",
    productPrice: "₹3,500",
    orderDate: "7 Feb 2026",
    orderTime: "12:57 PM",
    daysNotice: null,
    status: "cancelled",
    tags: ["1", "10", "4", "5"], // IDs
    clerk: "Shabarinath",
  },
  {
    key: "2",
    id: 2,
    userName: "Shaman",
    userPhone: "91 80861 65790",
    caseRef: "OS/000850/2026",
    address: "Shaman, Flat 3B, Highfield Enclave, Thrissur, Kerala - 680001",
    courtName: "District Court Thrissur",
    courtDistrict: "Thrissur",
    productName: "Interim Order #487565",
    productPrice: "$150",
    orderDate: "7 Feb 2026",
    orderTime: "12:57 PM",
    daysNotice: "03 days since payment",
    status: "order placed",
    tags: ["1", "10", "4", "5"],
    clerk: null,
  },
  {
    key: "3",
    id: 3,
    userName: "Gopalan",
    userPhone: "91 80861 65790",
    caseRef: "OS/000850/2026",
    address: "Gopalan, Green Valley Villa, District Court Road, Thrissur",
    courtName: "District Court Thrissur",
    courtDistrict: "Thrissur",
    productName: "Other",
    productSubtext: "Joint Petition Filed Under Section 13 B",
    productPrice: "₹2,500",
    orderDate: "7 Feb 2026",
    orderTime: "12:57 PM",
    daysNotice: "11 days since payment",
    status: "payment completed",
    tags: ["1", "10", "4", "5"],
    clerk: null,
  },
];

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

export default function BuildColumns({ setIsModalOpenView }: BuildColumnsProps) {
  // State Management
  const [cases, setCases] = useState<CaseRecord[]>(INITIAL_CASES);
  const [availableTags, setAvailableTags] = useState<CaseTag[]>(INITIAL_TAGS);

  // Create Tag Modal State
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [newTagName, setNewTagName] = useState<string>("");
  const [selectedColor, setSelectedColor] = useState<string>(TAG_COLORS[0]);
  const [editingTagId, setEditingTagId] = useState<string | null>(null);

  // Active row popover control
  const [activePopoverRow, setActivePopoverRow] = useState<string | null>(null);

  // Clerk assignment modal state
  const [assignModalRow, setAssignModalRow] = useState<string | null>(null);
  const [clerkInput, setClerkInput] = useState<string>("");

  const [isModalOpenShare, setIsModalOpenShare] = useState<boolean>(false);
  const [isModalOpen2, setIsModalOpen2] = useState<boolean>(false);
  const [isModalOrderDetails, setIsModaOrderDetails] = useState<boolean>(false);

  // Toast Handler for Copy Address
  const handleCopyAddress = (address: string): void => {
    navigator.clipboard.writeText(address);
    message.success("Address copied to clipboard!");
  };

  const handleAddOrUpdateTag = (): void => {
    if (!newTagName.trim()) {
      message.warning("Please enter a tag name");
      return;
    }

    if (editingTagId) {
      // Edit Tag
      setAvailableTags((prev) =>
        prev.map((tag) =>
          tag.id === editingTagId
            ? { ...tag, name: newTagName, color: selectedColor }
            : tag,
        ),
      );
      message.success("Tag updated successfully");
    } else {
      // Create Tag
      const newTag: CaseTag = {
        id: Date.now().toString(),
        name: newTagName.trim(),
        color: selectedColor,
      };
      setAvailableTags((prev) => [...prev, newTag]);
      message.success("New tag created!");
    }

    // Reset Modal
    setNewTagName("");
    setSelectedColor(TAG_COLORS[0]);
    setEditingTagId(null);
    setIsModalOpen(false);
  };

  const handleOpenEditTag = (tag: CaseTag): void => {
    setEditingTagId(tag.id);
    setNewTagName(tag.name);
    setSelectedColor(tag.color);
    setIsModalOpen(true);
  };

  const handleDeleteTag = (tagId: string): void => {
    setAvailableTags((prev) => prev.filter((t) => t.id !== tagId));
    // Remove tag from cases
    setCases((prev) =>
      prev.map((c) => ({
        ...c,
        tags: c.tags.filter((id) => id !== tagId),
      })),
    );
    message.info("Tag deleted");
  };

  const handleToggleTagForCase = (rowKey: string, tagId: string): void => {
    setCases((prev) =>
      prev.map((item) => {
        if (item.key === rowKey) {
          const hasTag = item.tags.includes(tagId);
          const updatedTags = hasTag
            ? item.tags.filter((id) => id !== tagId)
            : [...item.tags, tagId];
          return { ...item, tags: updatedTags };
        }
        return item;
      }),
    );
  };

  const handleRemoveTagPill = (rowKey: string, tagId: string): void => {
    setCases((prev) =>
      prev.map((item) => {
        if (item.key === rowKey) {
          return { ...item, tags: item.tags.filter((id) => id !== tagId) };
        }
        return item;
      }),
    );
  };

  const handleStatusChange = (rowKey: string, newStatus: CaseStatus): void => {
    setCases((prev) =>
      prev.map((item) =>
        item.key === rowKey ? { ...item, status: newStatus } : item,
      ),
    );
    message.success(`Status updated to ${newStatus}`);
  };

  const handleAssignClerk = (): void => {
    if (!clerkInput.trim()) {
      message.warning("Enter clerk name");
      return;
    }
    setCases((prev) =>
      prev.map((item) =>
        item.key === assignModalRow ? { ...item, clerk: clerkInput } : item,
      ),
    );
    message.success("Clerk assigned successfully!");
    setAssignModalRow(null);
    setClerkInput("");
  };

  const renderTagPopoverContent = (rowRecord: CaseRecord) => (
    <div className={styles.popoverContainer}>
      <Button
        className={styles.createNewTagBtn}
        icon={<TagOutlined />}
        onClick={() => {
          setEditingTagId(null);
          setNewTagName("");
          setSelectedColor(TAG_COLORS[0]);
          setIsModalOpen(true);
        }}
      >
        Create New Tag
      </Button>

      <div style={{ maxHeight: "280px", overflowY: "auto" }}>
        {availableTags.map((tag) => {
          const isSelected = rowRecord.tags.includes(tag.id);
          return (
            <div key={tag.id} className={styles.popoverTagItem}>
              <div
                className={styles.popoverTagPill}
                style={{
                  backgroundColor: tag.color,
                  opacity: isSelected ? 1 : 0.7,
                  border: isSelected ? "2px solid #18181b" : "none",
                }}
                onClick={() => handleToggleTagForCase(rowRecord.key, tag.id)}
              >
                {tag.name}
              </div>
              <div className={styles.popoverActions}>
                <EditOutlined onClick={() => handleOpenEditTag(tag)} />
                <DeleteOutlined onClick={() => handleDeleteTag(tag.id)} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );

  const columns: ColumnsType<CaseRecord> = [
    {
      title: "#",
      dataIndex: "id",
      key: "id",
      width: 10,
      render: (id: number) => (
        <span style={{ color: "#71717a", fontWeight: 600 }}>{id}</span>
      ),
    },
    {
      title: "USER INFO",
      dataIndex: "userName",
      key: "userInfo",
      width: 170,
      render: (_: unknown, record: CaseRecord) => (
        <div className={styles.userInfoCell}>
          <div className={styles.userName}>{record.userName}</div>
          <div className={styles.userPhone}>
            {record.userPhone}
            <Tooltip title="Copy Phone">
              <span
                style={{ cursor: "pointer" }}
                onClick={() => {
                  navigator.clipboard.writeText(record.userPhone);
                  message.info("Phone copied");
                }}
              >
                {Icons.copy}
              </span>
            </Tooltip>
          </div>
          <div className={styles.userCaseRef}>{record.caseRef}</div>
          <Button
            className={styles.copyBtn}
            icon={Icons.copy}
            onClick={() => handleCopyAddress(record.address)}
          >
            Copy Address
          </Button>
        </div>
      ),
    },
    {
      title: "COURT COMPLEX",
      dataIndex: "courtName",
      key: "courtComplex",
      width: 150,
      render: (_: unknown, record: CaseRecord) => (
        <div>
          <div className={styles.textBold}>{record.courtName}</div>
          <div className={styles.priceText}>{record.courtDistrict}</div>
        </div>
      ),
    },
    {
      title: "PRODUCTS",
      dataIndex: "productName",
      key: "products",
      width: 140,
      render: (_: unknown, record: CaseRecord) => (
        <div>
          <div className={styles.textBold}>{record.productName}</div>
          {record.productSubtext && (
            <div className={styles.priceText}>{record.productSubtext}</div>
          )}
          <div className={styles.priceText}>{record.productPrice}</div>
        </div>
      ),
    },
    {
      title: (
        <span className={styles.titleLogo}>ORDER DATE {Icons.orderDate}</span>
      ),
      dataIndex: "orderDate",
      key: "orderDate",
      width: 140,
      render: (_: unknown, record: CaseRecord) => (
        <div>
          <div className={styles.textBold}>{record.orderDate}</div>
          <div className={styles.priceText}>{record.orderTime}</div>
          {record.daysNotice && (
            <div className={styles.daysMuted}>{record.daysNotice}</div>
          )}
        </div>
      ),
    },
    {
      title: (
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <span>STATUS</span>
          {Icons.sort}
        </div>
      ),
      dataIndex: "status",
      key: "status",
      width: 160,
      render: (status: CaseStatus, record: CaseRecord) => (
        <div>
          <Select<CaseStatus | string>
            value="Update status"
            className={styles.statusSelect}
            style={{ width: "100%" }}
            suffixIcon={Icons.arrowDown}
            onChange={(value) => handleStatusChange(record.key, value as CaseStatus)}
            options={[
              { value: "cancelled", label: "Cancelled" },
              { value: "order placed", label: "Order Placed" },
              { value: "payment completed", label: "Payment Completed" },
            ]}
          />
          <div>
            {status === "cancelled" && (
              <span
                className={`${styles.statusBadge} ${styles.statusCancelled}`}
              >
                cancelled
              </span>
            )}
            {status === "order placed" && (
              <span className={`${styles.statusBadge} ${styles.statusPlaced}`}>
                order placed
              </span>
            )}
            {status === "payment completed" && (
              <span
                className={`${styles.statusBadge} ${styles.statusCompleted}`}
              >
                payment completed
              </span>
            )}
          </div>
        </div>
      ),
    },
    {
      title: "ORDER DETAILS / E-SIGN",
      key: "orderDetails",
      width: 60,
      render: (_: unknown, record: CaseRecord) => (
        <div>
          <Button
            className={styles.actionBtn2}
            onClick={() => setIsModalOpenView(true)}
          >
            View
          </Button>
          <Button
            className={styles.esignBtn}
            onClick={() => message.success("E-Sign request dispatched!")}
          >
            <EyeOutlined /> E-sign
          </Button>
        </div>
      ),
    },
    {
      title: (
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <span>TAGS / NOTE</span>
          {Icons.sort}
        </div>
      ),
      key: "tagsNote",
      width: 230,
      render: (_: unknown, record: CaseRecord) => (
        <div>
          <div style={{ display: "flex", gap: "6px", alignItems: "center" }}>
            <Popover
              content={() => renderTagPopoverContent(record)}
              trigger="click"
              placement="bottomLeft"
              open={activePopoverRow === record.key}
              onOpenChange={(visible) =>
                setActivePopoverRow(visible ? record.key : null)
              }
            >
              <div className={styles.tagTriggerBtn}>
                <span>Choose Tag</span>
                <DownOutlined style={{ fontSize: "10px" }} />
              </div>
            </Popover>

            <Tooltip title="Add Note">
              <Button
                className={styles.noteBtn}
                style={{
                  borderRadius: "8px",
                  width: "48px",
                  height: "40px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  background: "#f4f4f5",
                  border: "1px solid #e4e4e7",
                }}
                icon={Icons.note}
                onClick={() => setIsModalOpenView(true)}
              />
            </Tooltip>
          </div>

          {/* Applied Tags List */}
          <div className={styles.tagListWrapper}>
            {record.tags.map((tagId) => {
              const tagObj = availableTags.find((t) => t.id === tagId);
              if (!tagObj) return null;
              return (
                <Tag
                  key={tagId}
                  className={styles.tagPill}
                  style={{ backgroundColor: tagObj.color }}
                  closable
                  onClose={(e) => {
                    e.preventDefault();
                    handleRemoveTagPill(record.key, tagId);
                  }}
                >
                  {tagObj.name}
                </Tag>
              );
            })}
          </div>
        </div>
      ),
    },
    {
      title: (
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <span>CLERK</span>
          {Icons.sort}
        </div>
      ),
      dataIndex: "clerk",
      key: "clerk",
      width: 130,
      render: (clerk: string | null, record: CaseRecord) => {
        if (clerk) {
          return (
            <div>
              <div className={styles.clerkName}>{clerk}</div>
              <div className={styles.clerkActions}>
                <Tooltip title="Edit Clerk">
                  <EditOutlined
                    onClick={() => {
                      setAssignModalRow(record.key);
                      setClerkInput(clerk);
                    }}
                  />
                </Tooltip>
                <Tooltip title="Remove Clerk">
                  <DeleteOutlined
                    onClick={() => {
                      setCases((prev) =>
                        prev.map((c) =>
                          c.key === record.key ? { ...c, clerk: null } : c,
                        ),
                      );
                      message.info("Clerk unassigned");
                    }}
                  />
                </Tooltip>
                <Tooltip title="Share">
                  <ShareAltOutlined onClick={() => setIsModalOpenShare(true)} />
                </Tooltip>
              </div>
            </div>
          );
        }

        return (
          <Button
            className={styles.assignBtn}
            icon={Icons.assign}
            onClick={() => setIsModalOpen2(true)}
          >
            Assign
          </Button>
        );
      },
    },
  ];

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        {/* Antd Table Render */}
        <div className={styles.tableWrapper}>
          <Table<CaseRecord>
            columns={columns}
            dataSource={cases}
            pagination={false}
            rowKey="key"
            className={styles.tableStyle}
          />
        </div>
      </div>

      {/* Create/Edit Tag Modal */}
      <Modal
        open={isModalOpen}
        onCancel={() => setIsModalOpen(false)}
        footer={null}
        width={480}
        centered
        closeIcon={
          <CloseOutlined style={{ fontSize: "16px", color: "#52525b" }} />
        }
      >
        <div className={styles.modalContent}>
          <div className={styles.modalTitle}>Support Tags</div>
          <div className={styles.comModalSubtitle}>Create new tags here</div>

          <div style={{ marginBottom: "16px" }}>
            <label
              style={{
                display: "block",
                fontSize: "13px",
                fontWeight: 600,
                marginBottom: "8px",
                color: "#3f3f46",
              }}
            >
              New Tag Name
            </label>
            <Input
              placeholder="Enter Tag Name"
              value={newTagName}
              onChange={(e) => setNewTagName(e.target.value)}
              style={{
                height: "42px",
                borderRadius: "8px",
                background: "#f4f4f5",
                border: "none",
                fontSize: "14px",
              }}
            />
          </div>

          <div>
            <label
              style={{
                display: "block",
                fontSize: "13px",
                fontWeight: 600,
                marginBottom: "8px",
                color: "#3f3f46",
              }}
            >
              Choose Tag Color
            </label>
            <div className={styles.comColorPalette}>
              {TAG_COLORS.map((color, index) => (
                <div
                  key={index}
                  className={`${styles.comColorDot} ${selectedColor === color ? styles.comColorDotSelected : ""}`}
                  style={{ backgroundColor: color }}
                  onClick={() => setSelectedColor(color)}
                >
                  {selectedColor === color && (
                    <CheckOutlined
                      style={{ color: "#fff", fontSize: "11px" }}
                    />
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Live Preview Block */}
          <div className={styles.comPreviewBox}>
            <span
              style={{
                fontSize: "12px",
                color: "#8c8c8c",
                display: "block",
                marginBottom: "8px",
              }}
            >
              Preview
            </span>
            <Tag
              style={{
                backgroundColor: selectedColor,
                color: "#fff",
                borderRadius: "12px",
                padding: "4px 14px",
                fontSize: "12px",
                border: "none",
                fontWeight: 500,
              }}
            >
              {newTagName.trim() || "Tag Preview"}
            </Tag>
          </div>

          {/* Modal Buttons */}
          <div className={styles.comModalFooter}>
            <Button
              className={styles.comModalCancel}
              onClick={() => setIsModalOpen(false)}
            >
              Cancel
            </Button>
            <Button
              className={`${styles.comModalAdd} ${newTagName.trim() ? styles.comModalAdd + " active" : ""}`}
              onClick={handleAddOrUpdateTag}
            >
              {editingTagId ? "Update Tag" : "Add Tag"}
            </Button>
          </div>
        </div>
      </Modal>

      {/* Clerk Assignment Modal */}
      <Modal
        title="Assign Clerk"
        open={!!assignModalRow}
        onOk={handleAssignClerk}
        onCancel={() => setAssignModalRow(null)}
        okText="Assign"
        okButtonProps={{
          style: { backgroundColor: "#4a2138", borderColor: "#4a2138" },
        }}
      >
        <div style={{ padding: "12px 0" }}>
          <label
            style={{ display: "block", marginBottom: "8px", fontWeight: 600 }}
          >
            Clerk Name
          </label>
          <Input
            placeholder="e.g. Shabarinath"
            value={clerkInput}
            onChange={(e) => setClerkInput(e.target.value)}
          />
        </div>
      </Modal>

      {/* Calling AssignClerkModal component here */}
      <AssignClerkModal
        open={isModalOpen2}
        onClose={() => setIsModalOpen2(false)}
      />

      <OrderDetailsModal
        open={isModalOrderDetails}
        onClose={() => setIsModaOrderDetails(false)}
      />

      <OrderDetailsShareModal
        open={isModalOpenShare}
        onClose={() => setIsModalOpenShare(false)}
      />
    </div>
  );
}