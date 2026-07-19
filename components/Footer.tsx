export function Footer() {
  return (
    <footer className="foot">
      <div className="foot-inner">
        <div className="foot-top">
          <div style={{ maxWidth: 340 }}>
            <div className="brand-text" style={{ marginBottom: 18 }}>
              <span className="brand-name">Jolly&rsquo;s</span>
              <span className="brand-sub">Creamery</span>
            </div>
            <p className="foot-tag">
              Luxury and premium flavours, creating joyful memories for all.
            </p>
          </div>

          <div className="foot-cols">
            <div className="foot-col">
              <h5>Explore</h5>
              <a href="#">Our flavours</a>
              <a href="#">Jolly&rsquo;s on Wheels</a>
              <a href="#">Shop the pints</a>
              <a href="#">Gift boxes</a>
            </div>
            <div className="foot-col">
              <h5>Events</h5>
              <a href="#">Weddings</a>
              <a href="#">Corporate</a>
              <a href="#">Private parties</a>
              <a href="#enquire">Enquire</a>
            </div>
            <div className="foot-col">
              <h5>Connect</h5>
              <a href="#">Instagram</a>
              <a href="#">Facebook</a>
              <a href="#">hello@jollyscreamery.com</a>
            </div>
          </div>
        </div>

        <div className="foot-bottom">
          <span>© {new Date().getFullYear()} Jolly&rsquo;s Creamery · Colombo, Sri Lanka</span>
          <span>Design demo · three directions</span>
        </div>
      </div>
    </footer>
  );
}
