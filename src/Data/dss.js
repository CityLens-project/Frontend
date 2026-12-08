export const simulationDefaults = {
  volumeAssumption: "observed",
  startTime: "08:00",
  endTime: "10:00",
  scenarioType: "rerouting",
  affectedRoad: "Saad Ibn Abi Waqqas St",
  alternativeRoute: "Amr Ibn Al-As St",
  diversionPercent: 25,
}

export const volumeAssumptions = [
  {
    value: "observed",
    label: "Today's observed",
    factor: 1,
  },
  {
    value: "typical",
    label: "Typical weekday",
    factor: 1.1,
  },
  {
    value: "event",
    label: "Event day",
    factor: 1.2,
  },
]

export const scenarioTypes = [
  {
    value: "rerouting",
    label: "Traffic rerouting",
  },
  {
    value: "closure",
    label: "Road closure",
  },
]

export const roads = [
  {
    id: "saad-ibn-abi-waqqas",
    name: "Saad Ibn Abi Waqqas St",
  },
  {
    id: "amr-ibn-al-as",
    name: "Amr Ibn Al-As St",
  },
  {
    id: "gamal-abdel-nasser",
    name: "Gamal Abdel Nasser St",
  },
  {
    id: "abdel-moneim-riad",
    name: "Abdel Moneim Riad St",
  },
]

export const initialSimulation = {
  id: "scenario-a",
  name: "Scenario A",
  status: "simulated",

  metrics: {
    congestionBefore: 38,
    congestionAfter: 31,
    speedBefore: 34,
    speedAfter: 37,
    travelTimeBefore: 21,
    travelTimeAfter: 18,
    affectedRoads: 3,
    totalRoads: 4,
    easedRoads: 2,
    busierRoads: 1,
  },

  chartData: [
    {
      time: "08:00",
      before: 38,
      after: 31,
    },
    {
      time: "08:15",
      before: 42,
      after: 34,
    },
    {
      time: "08:30",
      before: 46,
      after: 36,
    },
    {
      time: "08:45",
      before: 43,
      after: 33,
    },
    {
      time: "09:00",
      before: 39,
      after: 31,
    },
    {
      time: "09:15",
      before: 35,
      after: 29,
    },
    {
      time: "09:30",
      before: 32,
      after: 27,
    },
    {
      time: "09:45",
      before: 30,
      after: 26,
    },
    {
      time: "10:00",
      before: 28,
      after: 25,
    },
  ],

  roadImpacts: [
    {
      id: "saad-ibn-abi-waqqas",
      name: "Saad Ibn Abi Waqqas St",
      before: 46,
      after: 31,
      impact: "eased",
    },
    {
      id: "amr-ibn-al-as",
      name: "Amr Ibn Al-As St",
      before: 28,
      after: 35,
      impact: "busier",
    },
    {
      id: "gamal-abdel-nasser",
      name: "Gamal Abdel Nasser St",
      before: 41,
      after: 34,
      impact: "eased",
    },
    {
      id: "abdel-moneim-riad",
      name: "Abdel Moneim Riad St",
      before: 25,
      after: 25,
      impact: "unchanged",
    },
  ],
}

function getVolumeFactor(volumeAssumption) {
  const assumption = volumeAssumptions.find(
    (item) => item.value === volumeAssumption,
  )

  return assumption?.factor ?? 1
}

function getTimeDuration(startTime, endTime) {
  const [startHour, startMinute] = startTime.split(":").map(Number)
  const [endHour, endMinute] = endTime.split(":").map(Number)

  return endHour * 60 + endMinute - (startHour * 60 + startMinute)
}

function getDiversionFactor(params) {
  if (params.scenarioType === "closure") {
    return 1.15
  }

  const diversionPercent = Number(params.diversionPercent) || 0

  return 1 - (diversionPercent - 25) / 500
}

function createChartData(congestionAfter) {
  const beforeValues = [38, 42, 46, 43, 39, 35, 32, 30, 28]

  return beforeValues.map((before, index) => {
    const reduction = 7 + index

    return {
      time: initialSimulation.chartData[index].time,
      before,
      after: Math.max(
        0,
        Math.round(before - reduction + (congestionAfter - 31)),
      ),
    }
  })
}

function createRoadImpacts(congestionAfter, params) {
  const affectedRoad = params.affectedRoad
  const alternativeRoute = params.alternativeRoute

  return initialSimulation.roadImpacts.map((road, index) => {
    if (road.name === affectedRoad) {
      return {
        ...road,
        after: congestionAfter,
        impact: "eased",
      }
    }

    if (
      params.scenarioType === "rerouting" &&
      road.name === alternativeRoute
    ) {
      return {
        ...road,
        after: Math.min(100, road.after + 7),
        impact: "busier",
      }
    }

    return { ...road }
  })
}

export function runSimulation(params = simulationDefaults, scenarioNumber = 2) {
  const volumeFactor = getVolumeFactor(params.volumeAssumption)
  const diversionFactor = getDiversionFactor(params)

  const duration = getTimeDuration(
    params.startTime,
    params.endTime,
  )

  const durationFactor = duration > 0 ? duration / 120 : 1

  const congestionAfter = Math.max(
    0,
    Math.min(
      100,
      Math.round(
        31 * volumeFactor * diversionFactor * durationFactor,
      ),
    ),
  )

  const speedAfter = Math.max(
    5,
    Math.round(37 - (congestionAfter - 31) * 0.4),
  )

  const travelTimeAfter = Math.max(
    1,
    Math.round(18 + (congestionAfter - 31) * 0.3),
  )

  const roadImpacts = createRoadImpacts(
    congestionAfter,
    params,
  )

  const easedRoads = roadImpacts.filter(
    (road) => road.impact === "eased",
  ).length

  const busierRoads = roadImpacts.filter(
    (road) => road.impact === "busier",
  ).length

  return {
    id: `scenario-${scenarioNumber}`,
    name: `Scenario ${String.fromCharCode(64 + scenarioNumber)}`,
    status: "simulated",

    metrics: {
      congestionBefore: 38,
      congestionAfter,
      speedBefore: 34,
      speedAfter,
      travelTimeBefore: 21,
      travelTimeAfter,
      affectedRoads: easedRoads + busierRoads,
      totalRoads: roads.length,
      easedRoads,
      busierRoads,
    },

    chartData: createChartData(congestionAfter),
    roadImpacts,
  }
}

export function resetSimulation() {
  return {
    params: { ...simulationDefaults },
    result: initialSimulation,
  }
}