export default function ProductLoading() {
  return (
    <div className="wrap pdp-wrap" aria-busy="true" aria-label="Loading product">
      <div className="pdp-skel-line pdp-skel-crumb" />
      <div className="pdp-grid">
        <div className="pdp-gallery">
          <div className="pdp-main-frame pdp-skel-box" />
        </div>
        <div className="pdp-info">
          <div className="pdp-skel-line pdp-skel-title" />
          <div className="pdp-skel-line pdp-skel-price" />
          <div className="pdp-skel-line pdp-skel-desc" />
          <div className="pdp-skel-line pdp-skel-btn" />
          <div className="pdp-skel-line pdp-skel-btn" />
        </div>
      </div>
    </div>
  );
}
