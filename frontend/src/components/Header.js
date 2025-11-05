import React from 'react';

const Header = ({ title, subtitle, icon }) => {
  return (
    <div className="row">
      <div className="col-12">
        <div className="d-flex align-items-center mb-4">
          {icon && <span className="display-4 me-3">{icon}</span>}
          <div>
            <h1 className="mb-0">
              {title}
            </h1>
            {subtitle && <p className="text-muted mb-0">{subtitle}</p>}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;