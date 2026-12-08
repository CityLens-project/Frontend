export const adminSummaryCards = [
  {
    title: "Total users",
    value: "1,248",
    description: "Registered citizen accounts",
    type: "users",
  },
  {
    title: "Active users",
    value: "1,034",
    description: "83% of all accounts",
    type: "active",
  },
  {
    title: "Total complaints",
    value: "312",
    description: "Submitted by citizens",
    type: "complaints",
  },
  {
    title: "Pending complaints",
    value: "24",
    description: "Awaiting review",
    type: "pending",
  },
];

export const userActivityData = {
  7: [
    { day: "Mon", users: 120 },
    { day: "Tue", users: 145 },
    { day: "Wed", users: 138 },
    { day: "Thu", users: 165 },
    { day: "Fri", users: 150 },
    { day: "Sat", users: 178 },
    { day: "Sun", users: 160 },
  ],

  30: [
    { day: "Week 1", users: 420 },
    { day: "Week 2", users: 510 },
    { day: "Week 3", users: 470 },
    { day: "Week 4", users: 590 },
  ],

  90: [
    { day: "Week 1", users: 350 },
    { day: "Week 2", users: 420 },
    { day: "Week 3", users: 390 },
    { day: "Week 4", users: 510 },
    { day: "Week 5", users: 480 },
    { day: "Week 6", users: 560 },
    { day: "Week 7", users: 530 },
    { day: "Week 8", users: 620 },
    { day: "Week 9", users: 590 },
    { day: "Week 10", users: 680 },
    { day: "Week 11", users: 640 },
    { day: "Week 12", users: 720 },
  ],
};

export const complaintsOverviewData = [
  { name: "Pending Review", value: 24 },
  { name: "In Progress", value: 58 },
  { name: "Resolved", value: 230 },
];

export const recentSystemActivity = [
  {
    id: "1",
    activity: "Complaint status updated",
    relatedUser: "Road Maintenance Team",
    type: "Complaint",
    date: "Nov 17, 2026",
    time: "09:12 AM",
    description:
      "The status of a citizen complaint was updated by the Road Maintenance Team.",
    details: [
      { label: "Complaint ID", value: "NC-1042" },
      { label: "Previous Status", value: "Pending Review" },
      { label: "Current Status", value: "In Progress" },
      { label: "Updated By", value: "Road Maintenance Team" },
      { label: "District", value: "Central District" },
    ],
  },
  {
    id: "2",
    activity: "New citizen account registered",
    relatedUser: "Omar Hassan",
    type: "Account",
    date: "Nov 17, 2026",
    time: "08:47 AM",
    description:
      "A new citizen account was successfully registered in the CityLens platform.",
    details: [
      { label: "User Name", value: "Omar Hassan" },
      { label: "User ID", value: "USR-2048" },
      { label: "Email", value: "omar.hassan@example.com" },
      { label: "Account Role", value: "Citizen" },
      { label: "Account Status", value: "Active" },
      { label: "Registration Date", value: "Nov 17, 2026" },
    ],
  },
  {
    id: "3",
    activity: "Account deactivated",
    relatedUser: "Salma Ibrahim",
    type: "Account",
    date: "Nov 16, 2026",
    time: "05:30 PM",
    description: "A citizen account was deactivated in the system.",
    details: [
      { label: "User Name", value: "Salma Ibrahim" },
      { label: "User ID", value: "USR-1982" },
      { label: "Account Role", value: "Citizen" },
      { label: "Previous Status", value: "Active" },
      { label: "Current Status", value: "Deactivated" },
      { label: "Action Date", value: "Nov 16, 2026" },
    ],
  },
  {
    id: "4",
    activity: "New complaint submitted",
    relatedUser: "Alex Morgan",
    type: "Complaint",
    date: "Nov 16, 2026",
    time: "02:05 PM",
    description:
      "A new road-related complaint was submitted through the CityLens citizen application.",
    details: [
      { label: "Complaint ID", value: "NC-1051" },
      { label: "Submitted By", value: "Alex Morgan" },
      { label: "Category", value: "Road Damage" },
      { label: "District", value: "North District" },
      { label: "Status", value: "Pending Review" },
      { label: "Submission Date", value: "Nov 16, 2026" },
    ],
  },
  {
    id: "5",
    activity: "Road image record uploaded",
    relatedUser: "Mina Ramsis",
    type: "Data",
    date: "Nov 16, 2026",
    time: "11:20 AM",
    description:
      "A new road image record was uploaded to the platform for road condition monitoring.",
    details: [
      { label: "Record ID", value: "IMG-3021" },
      { label: "Uploaded By", value: "Mina Ramsis" },
      { label: "Record Type", value: "Road Image" },
      { label: "District", value: "Industrial Zone" },
      { label: "Upload Date", value: "Nov 16, 2026" },
      { label: "Record Status", value: "Uploaded" },
    ],
  },
];

export const systemStatusData = [
  {
    name: "Backend API",
    status: "Operational",
    type: "success",
  },
  {
    name: "Database",
    status: "Operational",
    type: "success",
  },
  {
    name: "AI Services",
    status: "Warning",
    type: "warning",
  },
  {
    name: "Media Storage",
    status: "Operational",
    type: "success",
  },
];
