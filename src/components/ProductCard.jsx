import React from 'react';
import { PRODUCT_LIST } from '../data/ProductData';

const ProductCard = (props) => {
  return (
    <div className="dark-product-card">
      <div className="img-wrap-box">
        <img src={props.image} alt={props.title} />
        {props.isBestSeller && (
          <div className="hot-tag">สินค้าขายดี</div>
        )}
      </div>

      <div className="info-wrap-box">
        <div>
          <span className="brand-label">{props.author}</span>
          <h3 className="item-name-text">{props.title}</h3>
        </div>

        <div className="status-footer-box">
          <div className="stock-line">
            <span className="qty-count">คงเหลือ: {props.stock} ชิ้น</span>
            {props.stock > 0 ? (
              <span className="txt-ready">พร้อมขาย</span>
            ) : (
              <span className="txt-out">สินค้าหมด</span>
            )}
          </div>
          <span className="date-sub-text">ลงร้านเมื่อ: {props.publishDate}</span>
        </div>
      </div>
    </div>
  );
};

export const ProductList = () => {
  return (
    <div className="dark-fashion-box">
      <h2 className="section-title">รายการสินค้า</h2>
      
      <div className="dark-grid-layout">
        {PRODUCT_LIST.map((product) => (
          <ProductCard key={product.id} {...product} />
        ))}
      </div>
    </div>
  );
};

export default ProductList;