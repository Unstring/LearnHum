import * as Icons from '@ant-design/icons';
import React from 'react';

// Map icon names to Ant Design icon components
export const getIconComponent = (iconName?: string): React.ReactNode => {
  if (!iconName) return null;
  
  // Remove 'Outlined', 'Filled', 'TwoTone' suffix if present and add it back
  const IconComponent = (Icons as any)[iconName];
  
  if (IconComponent) {
    return React.createElement(IconComponent);
  }
  
  // Fallback to a default icon
  return React.createElement(Icons.FileOutlined);
};

export const getIconComponentWithStyle = (
  iconName?: string,
  style?: React.CSSProperties
): React.ReactNode => {
  if (!iconName) return null;
  
  const IconComponent = (Icons as any)[iconName];
  
  if (IconComponent) {
    return React.createElement(IconComponent, { style });
  }
  
  return React.createElement(Icons.FileOutlined, { style });
};
