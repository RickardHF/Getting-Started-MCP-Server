type Drone = {
    model: string,
    amount: number,
    specs: DroneSpecs
}

type DroneSpecs = {
    maxDistance: number,
    maxSpeed: number,
    loadCapacity: number,
    autonomous: boolean
}

const drones : Drone[] = [
    {
        model: "Long Distance XYZ",
        amount: 3,
        specs: {
            maxDistance: 100,
            loadCapacity: 10,
            autonomous: true,
            maxSpeed: 5
        }
    },
    {
        model: "Freight train",
        amount: 2,
        specs: {
            maxDistance: 50,
            loadCapacity: 25,
            autonomous: true,
            maxSpeed: 2
        }
    },
    {
        model: "Lightning",
        amount: 10,
        specs: {
            maxDistance: 10,
            loadCapacity: 0,
            autonomous: false,
            maxSpeed: 15
        }
    },
    {
        model: "Default",
        amount: 20,
        specs: {
            maxDistance: 20,
            loadCapacity: 5,
            autonomous: false,
            maxSpeed: 10
        }
    }
]

export {
    drones
}