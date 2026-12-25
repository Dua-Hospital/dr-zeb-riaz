// Pink October: the breast-cancer awareness band shows only in October (Pakistan time),
// and only once the client has confirmed breast checks as a service (spec §7.5).

export function isPinkOctober(month: number): boolean {
  return month === 10;
}

export function showPinkOctober(month: number, care: readonly { name: string; pending?: true }[]): boolean {
  const breast = care.find((t) => t.name === 'Breast checks');
  return isPinkOctober(month) && breast !== undefined && !breast.pending;
}

// Dr. Zeb's leave. Dates are Pakistan-time YYYY-MM-DD, both days included; online consultations continue.
export const LEAVE = { from: '2026-12-24', to: '2027-01-10' } as const;

export function isOnLeave(date: string): boolean {
  return date >= LEAVE.from && date <= LEAVE.to;
}
