"use client";
import { useEffect } from "react";
import { pushEvent } from "@/lib/datalayer";

export function CouponSeen({ tool }: { tool: string }) {
  useEffect(() => { pushEvent("coupon_view", { tool }); }, [tool]);
  return null;
}
