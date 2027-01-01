"use client";

import { createContext, useContext, useEffect, useState } from "react";

interface XRayContextValue {
  xray: boolean;
  toggleXray: () => void;
}

const XRayContext = createContext<XRayContextValue>({
  xray: false,
  toggleXray: () => {},
});

export function XRayProvider({ children }: { children: React.ReactNode }) {
  const [xray, setXray] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("xray-mode", xray);
    return () => {
      document.documentElement.classList.remove("xray-mode");
    };
  }, [xray]);

  return (
    <XRayContext.Provider
      value={{
        xray,
        toggleXray: () => setXray((prev) => !prev),
      }}
    >
      {children}
    </XRayContext.Provider>
  );
}

export function useXRay() {
  return useContext(XRayContext);
}
