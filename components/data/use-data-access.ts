"use client";

import * as React from "react";

/** True once this browser has confirmed an email for the data (flag cookie set by /api/data-access/verify). */
export function useDataAccess(): boolean {
  const [ok, setOk] = React.useState(false);
  React.useEffect(() => {
    setOk(document.cookie.split("; ").some((c) => c === "dps_data_ok=1"));
  }, []);
  return ok;
}
