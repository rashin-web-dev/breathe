import ResizeObserver from "resize-observer-polyfill";
import { UseCallbackRef } from "./use-callback-ref";
import { useState, useEffect, useLayoutEffect } from "react";

export function useMeasure() {
  const [element, attachRef] = UseCallbackRef();
  const [bounds, setBounds] = useState({});

  useLayoutEffect(() => {
    function onResize([entry]) {
      setBounds({
        height: entry.contentRect.height,
        width: entry.contentRect.width
      });
    }

    const observer = new ResizeObserver(onResize);

    if (element) {
      observer.observe(element);
    }

    return () => {
      observer.disconnect();
    };
  }, [element]);

  return {
    bounds,
    ref: attachRef
  };
}