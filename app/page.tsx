'use client';

import { useState } from 'react';
import styles from './page.module.scss';
import DummyView from '@/src/modules/click/components/dummy-view/dummy-view';
import OrdersDashboard from '@/src/modules/click/views';
import Sidebar, { MenuId } from '@/src/modules/click/components/sidebar/sidebar';

export default function Page() {
    const [activeMenu, setActiveMenu] = useState<MenuId>('groups');


  return (
      <div className={styles.layout}>
        <Sidebar activeMenu={activeMenu} setActiveMenu={setActiveMenu} />
        <div className={styles.mainContent}>
          {activeMenu === 'groups' ? <OrdersDashboard /> : <DummyView title={activeMenu} />}
        </div>
      </div>
  );
}