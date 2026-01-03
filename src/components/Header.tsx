import './Header.css';

interface HeaderProps {
  activeTab: 'all' | 'collection';
  onTabChange: (tab: 'all' | 'collection') => void;
  collectionCount: number;
  totalCards: number;
}

export function Header({
  activeTab,
  onTabChange,
  collectionCount,
  totalCards,
}: HeaderProps) {
  return (
    <header className="header">
      <div className="header-content">
        <div className="header-title">
          <h1>ドラゴンボール カードコレクション</h1>
          <p className="header-subtitle">Dragon Ball Card Collection</p>
        </div>

        <div className="header-stats">
          <div className="stat-badge">
            <span className="stat-number">{collectionCount}</span>
            <span className="stat-divider">/</span>
            <span className="stat-total">{totalCards}</span>
          </div>
          <span className="stat-label">コレクション</span>
        </div>
      </div>

      <nav className="header-nav">
        <button
          className={`nav-button ${activeTab === 'all' ? 'active' : ''}`}
          onClick={() => onTabChange('all')}
        >
          すべてのカード
        </button>
        <button
          className={`nav-button ${activeTab === 'collection' ? 'active' : ''}`}
          onClick={() => onTabChange('collection')}
        >
          マイコレクション
        </button>
      </nav>
    </header>
  );
}
