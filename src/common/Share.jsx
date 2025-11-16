import React from 'react'
import {
    WhatsappIcon,
    WhatsappShareButton,
  } from "react-share"; 

const Share = ({url, orderData}) => {
    const shareUrl = url;
    
    // If orderData is provided, format it according to the new template
    const formatOrderData = (data) => {
      if (!data) return shareUrl;
      
      const formatDate = (dateString) => {
        if (!dateString) return 'N/A';
        const date = new Date(dateString);
        return date.toLocaleDateString('en-GB', { 
          day: 'numeric', 
          month: 'long' 
        });
      };

      return `Order Details:

Order ID: #${data.orderId}

Order Date: ${formatDate(data.createdAt || data.orderDate)}

Address: ${data?.deliveryAddress?.houseNo ? `${data.deliveryAddress.houseNo}, ` : ''}${data?.deliveryAddress?.street ? `${data.deliveryAddress.street}, ` : ''}${data?.deliveryAddress?.city ? `${data.deliveryAddress.city}, ` : ''}${data?.deliveryAddress?.state ? `${data.deliveryAddress.state}. ` : ''}${data?.deliveryAddress?.pincode ? `Pin ${data.deliveryAddress.pincode}` : ''}

${data?.deliveryAddress?.pincode || ''}
GoogleMapLocation: https://www.google.com/maps/search/?q=%20https%3A%2F%2Fmaps.app.goo.gl%2FuGU5FJRMF4dPPXqP9%3Fg_st%3Dac%0A%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%0A%0A

Arrival Time: ${data?.arrivalTime || data?.deliveryTime || '4:00 PM'}

Amount: ₹${data?.totalAmount || '0'}/-

Comments:
${data?.comments || data?.specialInstructions || 'No special comments'}

Add-On Items:
${data?.addOns ? data.addOns.map((addon, index) => `${index + 1}. ${addon.name} Quantity ${addon.quantity}: ₹${addon.price || '0'}`).join('\n') : 'No add-on items'}

Product Name: ${data?.productName || 'N/A'}
Image URL: ${data?.prodimages?.[0] || data?.productImage || 'No image available'}

Inclusion: 
${data?.inclusion || data?.productInclusion || 'No inclusion details available'}

Customer: ${data?.customerFullName}
Phone: ${data?.customerContactNumber}`;
    };

    const shareContent = orderData ? formatOrderData(orderData) : shareUrl;

    return (
      <div
        style={{
          background: '#0000',
          height: '100vh',
          width: '100%',
        }}
      >
       
        <WhatsappShareButton
          url={shareContent}
        >
          <WhatsappIcon size={40} round={true} />
        </WhatsappShareButton>
      </div>
    );
}

export default Share
