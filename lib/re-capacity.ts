/**
 * State-wise installed renewable capacity (MW), as published by MNRE:
 * "State-wise (Location based) installed capacity of Renewable Power as on 31.10.2026".
 *
 * Copied from the PDF's table. Checks run when this file was made: every state's
 * solar parts add up to its solar total, every state's columns add up to its
 * total, and every column adds up to MNRE's India total row.
 * Data behind /green-power/supply-tracker/ and /data/india-renewable-capacity-by-state.csv.
 * When MNRE publishes a newer month, replace the rows and the AS_ON/URL below together.
 */
export type CapacityRow = {
  state: string;
  ground: number; // ground-mounted solar
  rooftop: number; // rooftop solar, including PM Surya Ghar
  hybridSolar: number; // solar component of wind-solar hybrid plants
  offgridKusum: number; // off-grid solar and PM-KUSUM component B
  solarTotal: number;
  wind: number;
  bioTotal: number;
  smallHydro: number;
  largeHydro: number;
  totalRE: number;
};

export const CAPACITY_AS_ON = "2026-10-31";
export const CAPACITY_CHECKED = "2026-12-13";
export const CAPACITY_SOURCE = {
  label: "MNRE, State-wise (location based) installed capacity of renewable power as on 31.10.2026",
  url: "https://mnre.gov.in/static/uploads/2026/11/4519bf2a3faca1ef18d71b8a267812a6.pdf",
};

const ROWS: CapacityRow[] = [
  { state: "Andhra Pradesh", ground: 6898.83, rooftop: 1314.54, hybridSolar: 679.76, offgridKusum: 88.82, solarTotal: 8981.95, wind: 4604.68, bioTotal: 637.52, smallHydro: 164.51, largeHydro: 3290.0, totalRE: 17678.66 },
  { state: "Arunachal Pradesh", ground: 1.27, rooftop: 6.68, hybridSolar: 0.0, offgridKusum: 9.17, solarTotal: 17.12, wind: 0.0, bioTotal: 0.0, smallHydro: 140.61, largeHydro: 2365.0, totalRE: 2522.73 },
  { state: "Assam", ground: 220.96, rooftop: 659.17, hybridSolar: 0.0, offgridKusum: 12.64, solarTotal: 892.77, wind: 0.0, bioTotal: 8.0, smallHydro: 34.11, largeHydro: 346.0, totalRE: 1280.88 },
  { state: "Bihar", ground: 315.74, rooftop: 276.53, hybridSolar: 0.0, offgridKusum: 21.28, solarTotal: 613.55, wind: 0.0, bioTotal: 146.47, smallHydro: 70.7, largeHydro: 0.0, totalRE: 830.72 },
  { state: "Chhattisgarh", ground: 1490.05, rooftop: 431.59, hybridSolar: 0.0, offgridKusum: 391.07, solarTotal: 2312.71, wind: 0.0, bioTotal: 289.92, smallHydro: 116.4, largeHydro: 120.0, totalRE: 2839.03 },
  { state: "Goa", ground: 8.52, rooftop: 94.8, hybridSolar: 0.0, offgridKusum: 1.49, solarTotal: 104.81, wind: 0.0, bioTotal: 1.94, smallHydro: 0.05, largeHydro: 0.0, totalRE: 106.8 },
  { state: "Gujarat", ground: 26202.27, rooftop: 8735.39, hybridSolar: 1653.66, offgridKusum: 200.53, solarTotal: 36791.84, wind: 17253.26, bioTotal: 140.11, smallHydro: 113.3, largeHydro: 1990.0, totalRE: 56288.51 },
  { state: "Haryana", ground: 267.76, rooftop: 1464.77, hybridSolar: 0.0, offgridKusum: 1214.2, solarTotal: 2946.73, wind: 0.0, bioTotal: 335.57, smallHydro: 73.5, largeHydro: 0.0, totalRE: 3355.8 },
  { state: "Himachal Pradesh", ground: 284.0, rooftop: 71.5, hybridSolar: 0.0, offgridKusum: 34.58, solarTotal: 390.09, wind: 0.0, bioTotal: 10.2, smallHydro: 1013.46, largeHydro: 11571.02, totalRE: 12984.77 },
  { state: "Jammu & Kashmir", ground: 2.49, rooftop: 242.6, hybridSolar: 0.0, offgridKusum: 38.75, solarTotal: 283.84, wind: 0.0, bioTotal: 5.0, smallHydro: 189.93, largeHydro: 3360.0, totalRE: 3838.77 },
  { state: "Jharkhand", ground: 121.0, rooftop: 98.66, hybridSolar: 0.0, offgridKusum: 227.74, solarTotal: 447.4, wind: 0.0, bioTotal: 20.14, smallHydro: 4.05, largeHydro: 210.0, totalRE: 681.59 },
  { state: "Karnataka", ground: 10924.47, rooftop: 953.21, hybridSolar: 586.75, offgridKusum: 231.65, solarTotal: 12696.07, wind: 8989.94, bioTotal: 1923.77, smallHydro: 1284.73, largeHydro: 3689.2, totalRE: 28583.71 },
  { state: "Kerala", ground: 342.27, rooftop: 2385.74, hybridSolar: 0.0, offgridKusum: 25.07, solarTotal: 2753.08, wind: 71.52, bioTotal: 2.5, smallHydro: 276.52, largeHydro: 2008.15, totalRE: 5111.77 },
  { state: "Ladakh", ground: 6.0, rooftop: 12.26, hybridSolar: 0.0, offgridKusum: 1.35, solarTotal: 19.61, wind: 0.0, bioTotal: 0.0, smallHydro: 45.79, largeHydro: 89.0, totalRE: 154.4 },
  { state: "Madhya Pradesh", ground: 5421.36, rooftop: 1124.88, hybridSolar: 0.0, offgridKusum: 197.77, solarTotal: 6744.0, wind: 3756.45, bioTotal: 165.37, smallHydro: 123.71, largeHydro: 2235.0, totalRE: 13024.53 },
  { state: "Maharashtra", ground: 12196.3, rooftop: 6202.16, hybridSolar: 0.0, offgridKusum: 2249.93, solarTotal: 20648.39, wind: 6542.11, bioTotal: 3042.26, smallHydro: 384.28, largeHydro: 3047.0, totalRE: 33664.04 },
  { state: "Manipur", ground: 0.6, rooftop: 11.46, hybridSolar: 0.0, offgridKusum: 6.39, solarTotal: 18.45, wind: 0.0, bioTotal: 0.0, smallHydro: 5.45, largeHydro: 105.0, totalRE: 128.9 },
  { state: "Meghalaya", ground: 0.0, rooftop: 0.21, hybridSolar: 0.0, offgridKusum: 4.07, solarTotal: 4.28, wind: 0.0, bioTotal: 13.8, smallHydro: 55.03, largeHydro: 322.0, totalRE: 395.11 },
  { state: "Mizoram", ground: 22.0, rooftop: 6.75, hybridSolar: 0.0, offgridKusum: 7.12, solarTotal: 35.87, wind: 0.0, bioTotal: 0.0, smallHydro: 45.47, largeHydro: 60.0, totalRE: 141.34 },
  { state: "Nagaland", ground: 0.0, rooftop: 2.19, hybridSolar: 0.0, offgridKusum: 2.58, solarTotal: 4.77, wind: 0.0, bioTotal: 0.0, smallHydro: 35.07, largeHydro: 75.0, totalRE: 114.84 },
  { state: "Odisha", ground: 727.96, rooftop: 548.62, hybridSolar: 0.0, offgridKusum: 84.67, solarTotal: 1361.25, wind: 0.0, bioTotal: 64.22, smallHydro: 140.63, largeHydro: 2154.55, totalRE: 3720.65 },
  { state: "Punjab", ground: 886.77, rooftop: 702.86, hybridSolar: 0.0, offgridKusum: 117.02, solarTotal: 1706.65, wind: 0.0, bioTotal: 584.17, smallHydro: 176.1, largeHydro: 1096.3, totalRE: 3563.22 },
  { state: "Rajasthan", ground: 39618.95, rooftop: 2434.53, hybridSolar: 2700.04, offgridKusum: 874.44, solarTotal: 45627.96, wind: 5840.29, bioTotal: 229.2, smallHydro: 23.85, largeHydro: 412.5, totalRE: 52133.8 },
  { state: "Sikkim", ground: 0.52, rooftop: 5.12, hybridSolar: 0.0, offgridKusum: 1.92, solarTotal: 7.56, wind: 0.0, bioTotal: 0.0, smallHydro: 55.11, largeHydro: 2282.0, totalRE: 2344.67 },
  { state: "Tamil Nadu", ground: 12927.72, rooftop: 1676.98, hybridSolar: 0.0, offgridKusum: 75.91, solarTotal: 14680.62, wind: 12339.02, bioTotal: 1055.12, smallHydro: 123.05, largeHydro: 2203.2, totalRE: 30401.01 },
  { state: "Telangana", ground: 4360.49, rooftop: 818.76, hybridSolar: 0.0, offgridKusum: 8.75, solarTotal: 5188.0, wind: 128.1, bioTotal: 246.48, smallHydro: 89.67, largeHydro: 2405.6, totalRE: 8057.85 },
  { state: "Tripura", ground: 7.94, rooftop: 19.25, hybridSolar: 0.0, offgridKusum: 23.64, solarTotal: 50.83, wind: 0.0, bioTotal: 0.0, smallHydro: 16.01, largeHydro: 0.0, totalRE: 66.84 },
  { state: "Uttar Pradesh", ground: 3193.12, rooftop: 3394.83, hybridSolar: 0.0, offgridKusum: 380.63, solarTotal: 6968.58, wind: 0.0, bioTotal: 2358.8, smallHydro: 50.6, largeHydro: 501.6, totalRE: 9879.58 },
  { state: "Uttarakhand", ground: 541.05, rooftop: 431.64, hybridSolar: 0.0, offgridKusum: 32.68, solarTotal: 1005.37, wind: 0.0, bioTotal: 161.49, smallHydro: 233.82, largeHydro: 5035.35, totalRE: 6436.03 },
  { state: "West Bengal", ground: 281.23, rooftop: 69.13, hybridSolar: 0.0, offgridKusum: 13.14, solarTotal: 363.5, wind: 0.0, bioTotal: 351.86, smallHydro: 98.5, largeHydro: 1341.2, totalRE: 2155.06 },
  { state: "Andaman & Nicobar Islands", ground: 25.05, rooftop: 7.82, hybridSolar: 0.0, offgridKusum: 0.27, solarTotal: 33.14, wind: 0.0, bioTotal: 0.0, smallHydro: 5.25, largeHydro: 0.0, totalRE: 38.39 },
  { state: "Chandigarh", ground: 6.34, rooftop: 73.09, hybridSolar: 0.0, offgridKusum: 0.81, solarTotal: 80.24, wind: 0.0, bioTotal: 0.0, smallHydro: 0.0, largeHydro: 0.0, totalRE: 80.24 },
  { state: "Dadra & Nagar Haveli and Daman & Diu", ground: 14.3, rooftop: 129.72, hybridSolar: 0.0, offgridKusum: 0.0, solarTotal: 144.02, wind: 0.0, bioTotal: 3.75, smallHydro: 0.0, largeHydro: 0.0, totalRE: 147.77 },
  { state: "Delhi", ground: 9.84, rooftop: 461.33, hybridSolar: 0.0, offgridKusum: 1.46, solarTotal: 472.63, wind: 0.0, bioTotal: 85.17, smallHydro: 0.0, largeHydro: 0.0, totalRE: 557.8 },
  { state: "Lakshadweep", ground: 2.45, rooftop: 4.63, hybridSolar: 0.0, offgridKusum: 2.52, solarTotal: 9.6, wind: 0.0, bioTotal: 0.0, smallHydro: 0.0, largeHydro: 0.0, totalRE: 9.6 },
  { state: "Puducherry", ground: 1.03, rooftop: 93.52, hybridSolar: 0.0, offgridKusum: 0.18, solarTotal: 94.73, wind: 0.0, bioTotal: 0.0, smallHydro: 0.0, largeHydro: 0.0, totalRE: 94.73 },
  { state: "Others", ground: 0.0, rooftop: 0.0, hybridSolar: 0.0, offgridKusum: 45.01, solarTotal: 45.01, wind: 4.3, bioTotal: 0.0, smallHydro: 0.0, largeHydro: 0.0, totalRE: 49.31 },
  { state: "India (total)", ground: 127330.66, rooftop: 34966.92, hybridSolar: 5620.21, offgridKusum: 6629.26, solarTotal: 174547.05, wind: 59529.67, bioTotal: 11882.83, smallHydro: 5189.26, largeHydro: 52314.67, totalRE: 303463.48 },
];

export const INDIA_TOTAL = ROWS.find((r) => r.state === "India (total)")!;
/** States and UTs, largest total first. */
export const CAPACITY_BY_STATE = ROWS.filter((r) => r.state !== "India (total)").sort((a, b) => b.totalRE - a.totalRE);

/** National status figures, each read from a government release. */
export const NATIONAL_FACTS = [
  {
    label: "Capacity awarded by central renewable energy implementing agencies with no power sale agreement signed",
    value: "43,942 MW",
    asOn: "2025-09-30",
    note: "Letters of award issued by the renewable energy implementing agencies where the power sale agreement with an end buyer is still unsigned. The same release says 24,928 MW of PSAs were signed since April 2023. MNRE said each case would be reviewed, with no blanket cancellations.",
    source: { label: "MNRE press release, PIB, 4 Nov 2025", url: "https://pib.gov.in/PressReleasePage.aspx?PRID=2186235" },
  },
] as const;
