export interface WorkloadSnapshot {
  currentHoursPerDay: number
  requiredHoursPerDay: number
  workloadLimitHours: number
}

export interface WorkloadRecommendation {
  status: 'green' | 'yellow' | 'red'
  message: string
  recommendedDailyHours: number
  recommendedDeadlineExtensionDays: number
}

export function analyzeWorkload(snapshot: WorkloadSnapshot): WorkloadRecommendation {
  const totalRequired = snapshot.currentHoursPerDay + snapshot.requiredHoursPerDay

  if (totalRequired <= snapshot.workloadLimitHours) {
    return {
      status: 'green',
      message: 'Students are within their healthy workload band.',
      recommendedDailyHours: snapshot.requiredHoursPerDay,
      recommendedDeadlineExtensionDays: 0,
    }
  }

  if (totalRequired <= snapshot.workloadLimitHours + 0.75) {
    return {
      status: 'yellow',
      message: 'Students are approaching overload. Consider reducing daily hours or moving the task start date.',
      recommendedDailyHours: Math.max(snapshot.requiredHoursPerDay - 0.5, 0.5),
      recommendedDeadlineExtensionDays: 2,
    }
  }

  return {
    status: 'red',
    message: 'Students are overloaded. Recommend 30 minutes/day or extend the deadline by 5 days.',
    recommendedDailyHours: 0.5,
    recommendedDeadlineExtensionDays: 5,
  }
}
