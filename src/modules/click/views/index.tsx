"use client";

import { useState, useEffect, useRef } from "react";
import BuildColumns from "./column";
import Icons from "../../../themes/icons";
import { Select, Pagination } from "antd";
import OrderDetailsModal from "../components/view-modal/view-modal";
import styles from "./orders-dashboard.module.scss";

type TabId =
  | "Orders"
  | "Clerks"
  | "Courts"
  | "Districts"
  | "Eligible";

type Tab = {
  label: any ;
  id: TabId;
};
const tabs: Tab[] = [
  { label: "Orders (121)", id: "Orders" },
  { label: <span>Clerks (40) <span className={styles.plus}>+</span></span>, id: "Clerks" },
  { label: "Courts (32)", id: "Courts" },
  { label: "Districts (14)", id: "Districts" },
  { label: "Eligible Users (11)", id: "Eligible" },
];

export default function OrdersDashboard() {
  const [activeTab, setActiveTab] = useState<TabId>("Orders");
  const [isModalOpen, setIsModalOpenView] = useState(false);
  const [indicatorStyle, setIndicatorStyle] = useState({ left: 4, width: 0 });

const tabRefs = useRef<Record<TabId, HTMLDivElement | null>>({
  Orders: null,
  Clerks: null,
  Courts: null,
  Districts: null,
  Eligible: null,
});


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
              ref={(el) => {
  tabRefs.current[tab.id] = el;
}}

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

      <OrderDetailsModal
        open={isModalOpen}
        onClose={() => setIsModalOpenView(false)}
      />
    </>
  );
}
