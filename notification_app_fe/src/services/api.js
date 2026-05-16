export const getNotifications = async () => {
  return [
    {
      ID: 1,
      Type: "Placement",
      Message: "Microsoft interview scheduled tomorrow",
      Timestamp: "2026-05-16 5:00 PM",
    },
    {
      ID: 2,
      Type: "Event",
      Message: "Hackathon registrations are open",
      Timestamp: "2026-05-16 3:30 PM",
    },
    {
      ID: 3,
      Type: "Result",
      Message: "Mid exam results published",
      Timestamp: "2026-05-16 1:00 PM",
    },
  ];
};