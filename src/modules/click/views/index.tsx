"use client";

import { useState, useEffect, useRef } from "react";
import { Table, Select, Pagination } from "antd";
import { Upload, SlidersHorizontal, Search } from "lucide-react";
import { initialOrders } from "../service/data";
import BuildColumns from "./column";
import styles from "./orders-dashboard.module.scss";
import { OrderData } from "../components/view-modal/types";
import OrderDetailsModal from "../components/view-modal/view-modal";
import Icons from "../../../themes/icons";
import AssignClerkModal from "../components/assign/assign";

const tabs = [
  { label: "Orders (121)", id: "Orders" },
  { label: "Clerks (40) +", id: "Clerks" },
  { label: "Courts (32)", id: "Courts" },
  { label: "Districts (14)", id: "Districts" },
  { label: "Eligible Users (11)", id: "Eligible" },
];

export default function OrdersDashboard() {
  const [activeTab, setActiveTab] = useState("Orders");
  const [orders, setOrders] = useState(initialOrders);
  const [indicatorStyle, setIndicatorStyle] = useState({ left: 4, width: 0 });
  const tabRefs = useRef({});

  // Dynamic calculation of sliding tab flow background
  useEffect(() => {
    const activeEl = tabRefs.current[activeTab];
    if (activeEl) {
      setIndicatorStyle({
        left: activeEl.offsetLeft,
        width: activeEl.offsetWidth,
      });
    }
  }, [activeTab]);

  const handleAddTag = (recordKey, newTag) => {
    setOrders((prev) =>
      prev.map((order) => {
        if (order.key === recordKey && !order.tags.includes(newTag)) {
          return { ...order, tags: [...order.tags, newTag] };
        }
        return order;
      }),
    );
  };

  const handleRemoveTag = (recordKey, tagToRemove) => {
    setOrders((prev) =>
      prev.map((order) => {
        if (order.key === recordKey) {
          return {
            ...order,
            tags: order.tags.filter((t) => t !== tagToRemove),
          };
        }
        return order;
      }),
    );
  };

  const [isModalOpen, setIsModalOpenView] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState<OrderData | null>(null);

  const handleViewOrder = (order: OrderData) => {
    setSelectedOrder(order);
    setIsModalOpenView(true);
  };

  // const columns = buildColumns({ handleAddTag, handleRemoveTag });

  return (
    <>
      <div className={styles.headerSection}>
        <div className={styles.titleBlock}>
          <h1 className={styles.pageTitle}>Certified True Copy (47834) admn</h1>
          <span className={styles.pageSubtitle}>
            Manage Your CTC Orders Here
          </span>
        </div>
        <div className={styles.actionsBlock}>
          <button className={styles.actionBtn}>{Icons.upload}</button>
          <button className={styles.actionBtn}>{Icons.filter}</button>
          <div className={styles.searchContainer}>
            <input
              type="text"
              placeholder="Search"
              className={styles.searchInput}
            />
            {Icons.search}
          </div>
        </div>
      </div>

      <div className={styles.tabsSection}>
        <div className={styles.tabsContainer}>
          {/* Smooth flow sliding pill layer */}
          <div
            className={styles.tabIndicator}
            style={{
              left: `${indicatorStyle.left}px`,
              width: `${indicatorStyle.width}px`,
            }}
          />
          {tabs.map((tab) => (
            <div
              key={tab.id}
              ref={(el) => (tabRefs.current[tab.id] = el)}
              className={`${styles.tabItem} ${activeTab === tab.id ? styles.tabItemActive : ""}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </div>
          ))}
        </div>
        <div className={styles.filterSelect}>
          <Select
            defaultValue="ORDERS"
            style={{ width: 140 }}
            // bordered={false}
            placeholder="Types"
            suffixIcon={Icons.arrowDown}
            options={[{ value: "ORDERS", label: "ORDERS" }]}
          />
        </div>
      </div>

      <div className={styles.contentArea}>
       
        <BuildColumns setIsModalOpenView={setIsModalOpenView} />
        
        <div className={styles.footerPagination}>
          <Pagination
            defaultCurrent={1}
            total={4810}
            showSizeChanger={false}
            showQuickJumper
            showTotal={() => null}
          />
        </div>
      </div>

      {/* {selectedOrder && ( */}
      <OrderDetailsModal
        open={isModalOpen}
        onClose={() => setIsModalOpenView(false)}
      />
      {/* )} */}

      {/* <AssignClerkModal
      setIsAssignOpen={()=> setIsAssignOpen(false)}

      /> */}
    </>
  );
}
