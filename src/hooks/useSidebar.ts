import { useState, useEffect } from 'react';

interface SidebarState {
  isVisible: boolean;
  width: number;
}

export function useSidebar() {
  const [sidebar, setSidebar] = useState<SidebarState>({
    isVisible: false,
    width: 0,
  });

  const toggleSidebar = () => {
    setSidebar(prev => ({
      isVisible: !prev.isVisible,
      width: prev.isVisible ? 0 : 280,
    }));
  };

  return {
    ...sidebar,
    toggleSidebar,
  };
}
