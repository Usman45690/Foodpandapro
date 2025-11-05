import React from 'react';

const Card = ({ 
  title, 
  subtitle, 
  icon, 
  children, 
  actions, 
  className = "", 
  headerClass = "",
  bodyClass = ""
}) => {
  return (
    <div className={`card border-0 shadow-sm ${className}`}>
      {(title || subtitle || icon) && (
        <div className={`card-header ${headerClass}`}>
          <div className="d-flex justify-content-between align-items-center">
            <div className="d-flex align-items-center">
              {icon && <span className="display-6 me-2">{icon}</span>}
              <div>
                {title && <h5 className="mb-0">{title}</h5>}
                {subtitle && <p className="text-muted mb-0">{subtitle}</p>}
              </div>
            </div>
            {actions && <div>{actions}</div>}
          </div>
        </div>
      )}
      <div className={`card-body ${bodyClass}`}>
        {children}
      </div>
    </div>
  );
};

export default Card;