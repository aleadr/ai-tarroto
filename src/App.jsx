import TarotReading from './components/TarotReading';
import './App.css';

function App() {
  const handleTipMe = () => {
    window.open('https://cwallet.com/t/T8FCFOQD', '_blank', 'width=600,height=700,scrollbars=yes,resizable=yes');
  };

  return (
    <div className="App">
      <TarotReading />
      <div className="app expanded2" style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '1rem',
        marginTop: '0'
      }}>
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '0.75rem',
          marginBottom: '0.5rem'
        }}>
          <span style={{ fontSize: '0.75rem', color: '#6c757d' }}>Powered by</span>
          <a href="https://mistral.ai" target="_blank" rel="noopener noreferrer">
            <img
              src="https://avatars.githubusercontent.com/u/132372032?s=200&v=4"
              alt="Mistral AI"
              style={{ width: '24px', height: '24px', borderRadius: '4px' }}
            />
          </a>
          <span style={{ fontSize: '0.75rem', color: '#6c757d' }}>×</span>
          <a href="https://blackbox.ai" target="_blank" rel="noopener noreferrer">
            <img
              src="https://www.blackbox.ai/logo-white.svg"
              alt="Blackbox AI"
              style={{ width: '80px', height: '24px', filter: 'invert(1)' }}
            />
          </a>
        </div>

        <a
          href="https://blackboxai.partnerlinks.io/8v2wgdjoi494"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            fontSize: '0.7rem',
            color: '#6c757d',
            textDecoration: 'none',
            transition: 'color 0.2s',
            marginBottom: '0.5rem'
          }}
          onMouseEnter={(e) => e.target.style.color = '#2e4a3f'}
          onMouseLeave={(e) => e.target.style.color = '#6c757d'}
        >
          Get your Blackbox API key →
        </a>

        <div style={{
          display: 'flex',
          gap: '1rem',
          flexWrap: 'wrap',
          justifyContent: 'center',
          alignItems: 'center'
        }}>

          <a
            href="https://github.com/aleadr/ai-tarroto"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '8px 20px',
              background: '#2e4a3f',
              border: 'none',
              borderRadius: '25px',
              color: 'white',
              textDecoration: 'none',
              fontSize: '0.9rem',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              boxShadow: '0 2px 4px rgba(13, 27, 42, 0.2)'
            }}
            onMouseEnter={(e) => {
              e.target.style.background = '#1f3329';
              e.target.style.transform = 'translateY(-2px)';
              e.target.style.boxShadow = '0 4px 8px rgba(13, 27, 42, 0.3)';
            }}
            onMouseLeave={(e) => {
              e.target.style.background = '#2e4a3f';
              e.target.style.transform = 'translateY(0)';
              e.target.style.boxShadow = '0 2px 4px rgba(13, 27, 42, 0.2)';
            }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
            </svg>
            View on GitHub
          </a>
        </div>

        <p style={{
          fontSize: '0.85rem',
          color: '#6c757d',
          margin: 0,
          textAlign: 'center',
          opacity: 0.8
        }}>
          Made in Cikarang, Jawa Barat, Indonesia.<br />
          Accompanied with a good cup of coffee from 🅾 <a
            href="https://www.instagram.com/hemeracoffee"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              color: '#6c757d',
              textDecoration: 'underline',
              transition: 'color 0.2s',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.25rem',
              marginBottom: '-0.25rem'
            }}
            onMouseEnter={(e) => e.target.style.color = '#2e4a3f'}
            onMouseLeave={(e) => e.target.style.color = '#6c757d'}
          >Hemera Coffee</a>.<br />
          2025.
        </p>
      </div>
    </div>
  );
}

export default App;
