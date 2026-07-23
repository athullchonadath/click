import styles from './dummy-view.module.scss';

interface DummyViewProps {
  title: string;
}

export default function DummyView({ title }: DummyViewProps) {
  return (
    <div className={styles.dummyView}>
      <h1
        style={{
          fontSize: '2rem',
          marginBottom: '1rem',
          textTransform: 'capitalize',
          color: '#4a2b5e',
          fontWeight: 700,
        }}
      >
        {title} Dashboard
      </h1>
      <p style={{ fontSize: '15px', color: '#666', marginBottom: '8px' }}>
        This is the dummy viewport component for the &quot;{title}&quot; menu.
      </p>
      <p style={{ fontSize: '14px', color: '#999' }}>
        Click the <strong>Groups</strong> icon (3rd icon) in the sidebar to view the interactive
        CTC Orders dashboard.
      </p>
    </div>
  );
}