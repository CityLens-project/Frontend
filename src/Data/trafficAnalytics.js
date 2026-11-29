export const districts = [
  "All districts",
  "Downtown",
  "Central",
  "Riverside",
  "Northside",
]

const roads = [
  {
    name: "Market Avenue",
    district: "Downtown",
    speed: 26,
    typicalSpeed: 32,
    difference: -6,
    status: "Moderate",
    yesterday: "↑ 8%",
  },
  {
    name: "Station Road",
    district: "Central",
    speed: 18,
    typicalSpeed: 30,
    difference: -12,
    status: "Heavy",
    yesterday: "↑ 14%",
  },
  {
    name: "Park Lane",
    district: "Central",
    speed: 42,
    typicalSpeed: 40,
    difference: 2,
    status: "Clear",
    yesterday: "↓ 6%",
  },
  {
    name: "Oak Road",
    district: "Northside",
    speed: 39,
    typicalSpeed: 38,
    difference: 1,
    status: "Clear",
    yesterday: "↓ 3%",
  },
  {
    name: "Riverside Road",
    district: "Riverside",
    speed: 24,
    typicalSpeed: 35,
    difference: -11,
    status: "Heavy",
    yesterday: "↑ 10%",
  },
  {
    name: "Garden Street",
    district: "Downtown",
    speed: 31,
    typicalSpeed: 36,
    difference: -5,
    status: "Moderate",
    yesterday: "↑ 5%",
  },
  {
    name: "Bridge Street",
    district: "Riverside",
    speed: 36,
    typicalSpeed: 38,
    difference: -2,
    status: "Clear",
    yesterday: "↓ 2%",
  },
  {
    name: "University Road",
    district: "Northside",
    speed: 28,
    typicalSpeed: 34,
    difference: -6,
    status: "Moderate",
    yesterday: "↑ 4%",
  },
]

const baseCongestion = [
  { time: "06:00", today: 18, yesterday: 22 },
  { time: "08:00", today: 42, yesterday: 35 },
  { time: "10:00", today: 30, yesterday: 28 },
  { time: "12:00", today: 48, yesterday: 40 },
  { time: "14:00", today: 58, yesterday: 52 },
  { time: "16:00", today: 78, yesterday: 65 },
  { time: "18:00", today: 68, yesterday: 72 },
  { time: "20:00", today: 45, yesterday: 50 },
  { time: "22:00", today: 25, yesterday: 30 },
]

const basePeakHours = [
  { time: "15:00 - 17:00", index: 100, level: "Heavy" },
  { time: "05:00 - 06:00", index: 90, level: "Heavy" },
  { time: "19:00 - 21:00", index: 72, level: "Heavy" },
  { time: "08:00 - 10:00", index: 22, level: "Clear" },
]

const districtCongestion = [
  { name: "Downtown", value: 62, color: "bg-orange-500" },
  { name: "Central", value: 44, color: "bg-yellow-500" },
  { name: "Riverside", value: 28, color: "bg-green-500" },
  { name: "Northside", value: 18, color: "bg-green-500" },
]


const getDistribution = (filteredRoads) => {
  const total = filteredRoads.length || 1

  const statuses = [
    { name: "Clear", color: "#22C55E" },
    { name: "Moderate", color: "#F59E0B" },
    { name: "Heavy", color: "#EF4444" },
  ]

  return statuses.map((status) => {
    const count = filteredRoads.filter(
      (road) => road.status === status.name
    ).length

    return {
      name: status.name,
      roads: count,
      value: Math.round((count / total) * 100),
      color: status.color,
    }
  })
}

const getStats = (filteredRoads) => {
  const total = filteredRoads.length || 1

  const averageSpeed = Math.round(
    filteredRoads.reduce((sum, road) => sum + road.speed, 0) / total
  )

  const averageTypicalSpeed = Math.round(
    filteredRoads.reduce((sum, road) => sum + road.typicalSpeed, 0) / total
  )

  const congestionIndex = Math.round(
    filteredRoads.reduce((sum, road) => {
      return sum + Math.max(0, (50 - road.speed) * 2)
    }, 0) / total
  )

  const vehiclesObserved = filteredRoads.length * 3120

  const typicalJourney = Math.round(
    30 * (averageTypicalSpeed / Math.max(averageSpeed, 1))
  )

  return [
    {
      title: "Average speed",
      value: `${averageSpeed} km/h`,
      description: "Average speed across selected roads",
      icon: "speed",
      color: "blue",
    },
    {
      title: "Congestion index",
      value: `${Math.min(congestionIndex, 100)} / 100`,
      description: "Traffic congestion in selected area",
      icon: "congestion",
      color: "orange",
    },
    {
      title: "Vehicles observed",
      value: vehiclesObserved.toLocaleString("en-US"),
      description: "Estimated vehicles on monitored roads",
      icon: "vehicles",
      color: "indigo",
    },
    {
      title: "Typical journey",
      value: `${typicalJourney} min`,
      description: "Estimated journey time",
      icon: "journey",
      color: "green",
    },
  ]
}

const getCongestion = (filteredRoads) => {
  const total = filteredRoads.length || 1

  const averageSpeed =
    filteredRoads.reduce((sum, road) => sum + road.speed, 0) / total

  const factor = Math.max(0.5, Math.min(1.5, (50 - averageSpeed) / 25))

  return baseCongestion.map((item) => ({
    ...item,
    today: Math.min(100, Math.round(item.today * factor)),
    yesterday: Math.min(100, Math.round(item.yesterday * factor)),
  }))
}

const getPeakHours = (filteredRoads) => {
  const total = filteredRoads.length || 1

  const averageSpeed =
    filteredRoads.reduce((sum, road) => sum + road.speed, 0) / total

  const factor = Math.max(0.5, Math.min(1.5, (50 - averageSpeed) / 25))

  return basePeakHours.map((item) => {
    const index = Math.min(100, Math.round(item.index * factor))

    return {
      ...item,
      index,
      level:
        index >= 70 ? "Heavy" : index >= 40 ? "Moderate" : "Clear",
    }
  })
}

export const getTrafficData = (district = "All districts") => {
  const filteredRoads =
    district === "All districts"
      ? roads
      : roads.filter((road) => road.district === district)

  const filteredDistricts =
    district === "All districts"
      ? districtCongestion
      : districtCongestion.filter((item) => item.name === district)

  return {
    roads: filteredRoads,
    stats: getStats(filteredRoads),
    congestion: getCongestion(filteredRoads),
    peakHours: getPeakHours(filteredRoads),
    districtsCongestion: filteredDistricts,
    distribution: getDistribution(filteredRoads),
  }
}
