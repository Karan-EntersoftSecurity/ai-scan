export const getStatusBadgeVariant = (status: string) => {
  switch (status) {
    case "active":
      return "default";
    case "inactive":
      return "secondary";
    case "completed":
      return "outline";
    case "on-hold":
      return "secondary";
    default:
      return "outline";
  }
};

export const getPriorityBadgeVariant = (priority: string) => {
  switch (priority) {
    case "critical":
      return "destructive";
    case "high":
      return "default";
    case "medium":
      return "outline";
    case "low":
      return "secondary";
    default:
      return "outline";
  }
};

