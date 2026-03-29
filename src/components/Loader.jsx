import './Loader.css'

export default function Loader({ visible }) {
  return (
    <div className={`loader-overlay ${!visible ? 'hidden' : ''}`}>
      <div className="loader-spinner">
        <div className="loader-ring" />
        <div className="loader-ring" />
        <div className="loader-ring" />
      </div>
      <span className="loader-text">PS.dev</span>
    </div>
  )
}
