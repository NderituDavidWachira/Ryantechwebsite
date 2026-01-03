// src/DesignBranding.jsx
import React from 'react';

const DesignBranding = () => {
  return (
    <div style={{ height: '90vh', width: '100%', marginTop: '80px' }}>
      {/* marginTop: '80px' ensures the PDF doesn't hide behind your fixed Header.
         The PDF file must be in your 'public' folder.
      */}
      <iframe 
        src="/Ryantech Branding Catalog.pdf" 
        width="100%" 
        height="100%" 
        style={{ border: 'none' }}
        title="Ryantech Branding Catalog"
      />
    </div>
  );
};

export default DesignBranding;