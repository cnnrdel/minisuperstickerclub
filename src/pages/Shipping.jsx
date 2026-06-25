import FileManager from '../components/layout/FileManager';
import './ContentPage.css';

export default function Shipping() {
  return (
    <FileManager title="SHIPPING & RETURNS">
      <div className="content-page">
        <h1 className="content-page__title">Shipping & Returns</h1>

        <div className="policy-section">
          <h3>Processing Time</h3>
          <p>Orders take 1–4 business days to process before shipment. During sales and holidays, processing may take longer.</p>
        </div>

        <div className="policy-section">
          <h3>US Domestic</h3>
          <ul>
            <li>$3.98 flat rate — free on orders over $35</li>
            <li>USPS First Class Mail (including PO Boxes)</li>
            <li>2–5 business days after shipment</li>
            <li>Tracking included</li>
          </ul>
        </div>

        <div className="policy-section">
          <h3>International</h3>
          <p>Available to Australia, Canada, Japan, New Zealand, South Korea, and select European countries.</p>
          <ul>
            <li>USPS First Class: 7–21 business days</li>
            <li>DHL Express: 1–6 business days</li>
            <li>Customers responsible for customs duties</li>
            <li>We do not label packages as "gifts"</li>
          </ul>
        </div>

        <div className="policy-section">
          <h3>Returns</h3>
          <ul>
            <li>Free returns for US customers within 15 days of delivery</li>
            <li>Items must be unused and in original condition</li>
            <li>Email us to receive a return label</li>
            <li>Refunds issued within 15 days of receiving the return</li>
            <li>Exchanges not currently available</li>
          </ul>
        </div>

        <p className="content-page__body">
          Questions? <a href="mailto:hello@minisupersticker.club" className="content-link">
            hello@minisupersticker.club
          </a>
        </p>
      </div>
    </FileManager>
  );
}
