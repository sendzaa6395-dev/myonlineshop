import React from 'react';
import { PRODUCT_LIST } from '../data/ProductData';

export const ProductList = () => {
  return (
    <div className="dark-fashion-box">
      <h2 className="section-title">รายการสินค้า</h2>
      
      <div className="dark-grid-layout">
        {PRODUCT_LIST.map((product) => (
          <div key={product.id} className="dark-product-card">
            
            <div className="img-wrap-box">
              <img src={product.image} alt={product.title} />
              {product.isBestSeller && (
                <div className="hot-tag">สินค้าขายดี</div>
              )}
            </div>

            <div className="info-wrap-box">
              <div className="main-details">
                <h3 className="item-name-text">{product.title}</h3>
              </div>

              <div className="status-footer-box">
                <div className="stock-line">
                  <span className="qty-count">คลัง: {product.stock} ชิ้น</span>
                  {product.stock > 0 ? (
                    <span className="txt-ready">พร้อมขาย</span>
                  ) : (
                    <span className="txt-out">สินค้าหมด</span>
                  )}
                </div>
              </div>
            </div>

          </div>
        ))}
      </div>
    </div>
  );
};