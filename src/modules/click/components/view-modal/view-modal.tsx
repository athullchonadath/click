"use client";

import { useState, useRef, useEffect } from "react";
import { TABS } from "./data";
import { X, Copy, Check } from "lucide-react";
import { OrderData, OrderDetailsModalProps, TabId } from "./types";
import styles from "./view.module.scss";

export default function OrderDetailsModal({
  open,
  onClose,
}: OrderDetailsModalProps) {
  const [activeTab, setActiveTab] = useState<TabId>("case");
  const [copied, setCopied] = useState(false);
  const [indicatorStyle, setIndicatorStyle] = useState({ left: 0, width: 0 });

  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const orderData: OrderData = {
    header: {
      orderId: "2298",
      trackingId: "EL767335963IN",
      paymentCompleted: "27 Feb 2026 01:54 PM",
      orderPlaced: "27 Feb 2026 02:01 PM",
      assigned: "3 Mar 2026 05:35 PM",
      applied: "26 Mar 2026 10:45 AM",
      dispatched: "27 Feb 2026 01:54 PM",
      delivered: "30 Mar 2026 06:03 PM",
    },
    caseDetails: {
      caseNumber: "OS/300179/2024",
      legalName: "Anil philip",
      name: "Anil philip",
      email: "anilphilipka@gmail.com",
      phone: "919495862301",
      deliveryFeedback: "Issue: N/A",
    },
    address: {
      pincode: "682028",
      addressLine1: "67/67A flat no D 1st floor",
      addressLine2: "attaniyathu road vennal",
      city: "kochi",
      district: "kochi",
      state: "kerala",
      country: "India",
    },
    products: [
      {
        id: 1,
        title: "Product 1",
        type: "judgement",
        orderDate: "attaniyathu road vennal",
        file: "N/A",
      },
    ],
    eSignDocs: [
      {
        id: 1,
        title: "eSign 1",
        digioId: "DID260227135944268625QRAGSUK5WP37",
        status: "Completed",
        signedDocUrl: "#",
        auditLogUrl: "#",
      },
    ],
  };

  useEffect(() => {
    const activeTabIndex = TABS.findIndex((t) => t.id === activeTab);
    const currentTabEl = tabRefs.current[activeTabIndex];
    if (currentTabEl) {
      setIndicatorStyle({
        left: currentTabEl.offsetLeft,
        width: currentTabEl.offsetWidth,
      });
    }
  }, [activeTab, open]);

  const handleCopyAddress = () => {
    const addr = orderData.address;
    const textToCopy = `${addr.addressLine1}, ${addr.addressLine2}, ${addr.city}, ${addr.district}, ${addr.state} - ${addr.pincode}, ${addr.country}`;
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (!open) return null;

  return (
    <div className={styles.backdrop} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <div className={styles.header}>
          <h3 className={styles.title}>Order Details</h3>
          <button
            onClick={onClose}
            className={styles.closeButton}
            aria-label="Close modal"
          >
            <X size={18} />
          </button>
        </div>

        <div className={styles.body}>
          <div className={styles.summaryGrid}>
            <div className={styles.summaryRow}>
              <span className={styles.label}>Order ID:</span>
              <span className={styles.value}>{orderData.header.orderId}</span>
            </div>
            <div className={styles.summaryRow}>
              <span className={styles.label}>Tracking ID:</span>
              <span className={styles.value}>
                {orderData.header.trackingId}
              </span>
            </div>
            <div className={styles.summaryRow}>
              <span className={styles.label}>Payment completed:</span>
              <span className={styles.value}>
                {orderData.header.paymentCompleted}
              </span>
            </div>
            <div className={styles.summaryRow}>
              <span className={styles.label}>Order placed:</span>
              <span className={styles.value}>
                {orderData.header.orderPlaced}
              </span>
            </div>
            <div className={styles.summaryRow}>
              <span className={styles.label}>Assigned:</span>
              <span className={styles.value}>{orderData.header.assigned}</span>
            </div>
            <div className={styles.summaryRow}>
              <span className={styles.label}>Applied:</span>
              <span className={styles.value}>{orderData.header.applied}</span>
            </div>
            <div className={styles.summaryRow}>
              <span className={styles.label}>Dispatched:</span>
              <span className={styles.value}>
                {orderData.header.dispatched}
              </span>
            </div>
            <div className={styles.summaryRow}>
              <span className={styles.label}>Delivered:</span>
              <span className={styles.value}>{orderData.header.delivered}</span>
            </div>
          </div>

          <div className={styles.divider} />

          <div className={styles.tabBar}>
            <div className={styles.tabList}>
              {TABS.map((tab, idx) => {
                const isActive = activeTab === tab.id;

                return (
                  <button
                    key={tab.id}
                    ref={(el) => {
                      tabRefs.current[idx] = el;
                    }}
                    onClick={() => setActiveTab(tab.id)}
                    className={`${styles.tab} ${isActive ? styles.tabActive : ""}`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
            <div
              className={styles.tabIndicator}
              style={{
                left: `${indicatorStyle.left}px`,
                width: `${indicatorStyle.width}px`,
              }}
            />
          </div>

          <div className={styles.panel}>
            {activeTab === "case" && (
              <div className={styles.tabContent}>
                <div className={styles.field}>
                  <span className={styles.label}>Case Number:</span>
                  <span className={styles.fieldValue}>
                    {orderData.caseDetails.caseNumber}
                  </span>
                </div>
                <div className={styles.field}>
                  <span className={styles.label}>Legal Name:</span>
                  <span className={styles.fieldValue}>
                    {orderData.caseDetails.legalName}
                  </span>
                </div>
                <div className={styles.field}>
                  <span className={styles.label}>Name:</span>
                  <span className={styles.fieldValue}>
                    {orderData.caseDetails.name}
                  </span>
                </div>
                <div className={styles.field}>
                  <span className={styles.label}>Email:</span>
                  <span className={styles.fieldValue}>
                    {orderData.caseDetails.email}
                  </span>
                </div>
                <div className={styles.field}>
                  <span className={styles.label}>Phone:</span>
                  <span className={styles.fieldValue}>
                    {orderData.caseDetails.phone}
                  </span>
                </div>
                <div className={styles.field}>
                  <span className={styles.label}>Delivery Feedback:</span>
                  <div
                    className={`${styles.fieldValue} ${styles.feedbackValue}`}
                  >
                    <span className={styles.dot} />
                    <span>{orderData.caseDetails.deliveryFeedback}</span>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "address" && (
              <div className={styles.tabContent}>
                <div className={styles.copyRow}>
                  <button
                    onClick={handleCopyAddress}
                    className={styles.copyButton}
                  >
                    {copied ? (
                      <>
                        <Check size={14} className={styles.checkIcon} />
                        <span className={styles.copiedText}>Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy size={14} className={styles.copyIcon} />
                        <span>Copy Address</span>
                      </>
                    )}
                  </button>
                </div>

                <div className={styles.field}>
                  <span className={styles.label}>Pincode:</span>
                  <span className={styles.fieldValue}>
                    {orderData.address.pincode}
                  </span>
                </div>
                <div className={styles.field}>
                  <span className={styles.label}>Address Line 1:</span>
                  <span className={styles.fieldValue}>
                    {orderData.address.addressLine1}
                  </span>
                </div>
                <div className={styles.field}>
                  <span className={styles.label}>Address Line 2:</span>
                  <span className={styles.fieldValue}>
                    {orderData.address.addressLine2}
                  </span>
                </div>
                <div className={styles.field}>
                  <span className={styles.label}>City:</span>
                  <span className={styles.fieldValue}>
                    {orderData.address.city}
                  </span>
                </div>
                <div className={styles.field}>
                  <span className={styles.label}>District:</span>
                  <span className={styles.fieldValue}>
                    {orderData.address.district}
                  </span>
                </div>
                <div className={styles.field}>
                  <span className={styles.label}>State:</span>
                  <span className={styles.fieldValue}>
                    {orderData.address.state}
                  </span>
                </div>
                <div className={styles.field}>
                  <span className={styles.label}>Country:</span>
                  <span className={styles.fieldValue}>
                    {orderData.address.country}
                  </span>
                </div>
              </div>
            )}

            {activeTab === "products" && (
              <div className={styles.tabContent}>
                {orderData.products.map((item) => (
                  <div key={item.id} className={styles.productBlock}>
                    <h4 className={styles.productTitle}>{item.title}</h4>
                    <div className={styles.field}>
                      <span className={styles.label}>Type:</span>
                      <span className={styles.fieldValue}>{item.type}</span>
                    </div>
                    <div className={styles.field}>
                      <span className={styles.label}>Order Date:</span>
                      <span className={styles.fieldValue}>
                        {item.orderDate}
                      </span>
                    </div>
                    <div className={styles.field}>
                      <span className={styles.label}>File:</span>
                      <span className={styles.fileLink}>{item.file}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === "esign" && (
              <div className={styles.tabContent}>
                {orderData.eSignDocs.map((item) => (
                  <div key={item.id} className={styles.productBlock}>
                    <h4 className={styles.productTitle}>{item.title}</h4>
                    <div className={styles.field}>
                      <span className={styles.label}>Digio ID:</span>
                      <span
                        className={`${styles.fieldValue} ${styles.breakAll}`}
                      >
                        {item.digioId}
                      </span>
                    </div>
                    <div className={styles.field}>
                      <span className={styles.label}>Status:</span>
                      <span className={styles.fieldValue}>{item.status}</span>
                    </div>
                    <div className={styles.field}>
                      <span className={styles.label}>Signed Document:</span>
                      <a
                        href={item.signedDocUrl}
                        onClick={(e) => e.preventDefault()}
                        className={styles.link}
                      >
                        View Signed Document
                      </a>
                    </div>
                    <div className={styles.field}>
                      <span className={styles.label}>Audit Log:</span>
                      <a
                        href={item.auditLogUrl}
                        onClick={(e) => e.preventDefault()}
                        className={styles.link}
                      >
                        View Audit Log
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
