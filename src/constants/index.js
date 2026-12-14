const mongoose = require('mongoose');

module.exports.carEngineType = [
  'petrol',
  'diesel',
  'electric',
  'hybrid',
  'gas',
];

module.exports.carGearType = ['manual', 'automatic', 'robot', 'variator'];

const typesIds = {
  trucks: new mongoose.Types.ObjectId(),
  passenger: new mongoose.Types.ObjectId(),
  suvs: new mongoose.Types.ObjectId(),
  crossovers: new mongoose.Types.ObjectId(),
  sports: new mongoose.Types.ObjectId(),
  military: new mongoose.Types.ObjectId(),
  concepts: new mongoose.Types.ObjectId(),
};

module.exports.typesData = [
  {
    _id: typesIds.trucks,
    title: 'Trucks',
    description:
      'Heavy and light commercial vehicles designed for transporting cargo and goods.',
  },
  {
    _id: typesIds.passenger,
    title: 'Passenger cars',
    description:
      'Standard everyday vehicles built primarily for comfortable personal and family transport.',
  },
  {
    _id: typesIds.suvs,
    title: 'SUVs',
    description:
      'Rugged, high-clearance four-wheel-drive vehicles capable of handling rough off-road terrain.',
  },
  {
    _id: typesIds.crossovers,
    title: 'Crossovers',
    description:
      'Unibody vehicles combining the elevated ride height of an SUV with the handling and efficiency of a passenger car.',
  },
  {
    _id: typesIds.sports,
    title: 'Sports cars',
    description:
      'High-performance vehicles engineered for speed, sharp handling, and dynamic driving.',
  },
  {
    _id: typesIds.military,
    title: 'Military vehicles',
    description:
      'Tactical, armored, and specialized transport built for defense and extreme conditions.',
  },
  {
    _id: typesIds.concepts,
    title: 'Concept cars',
    description:
      'Experimental prototypes showcasing futuristic designs, new styling, and upcoming automotive technologies.',
  },
];

module.exports.carsData = [
  {
    brand: 'Toyota',
    model: 'Camry',
    year: 2024,
    color: 'Black',
    engine_type: 'hybrid',
    bodywork_type: 'sedan',
    gear_type: 'variator',
    new: true,
    type_id: typesIds.passenger,
  },
  {
    brand: 'Volkswagen',
    model: 'Golf',
    year: 2021,
    color: 'Silver',
    engine_type: 'petrol',
    bodywork_type: 'hatchback',
    gear_type: 'robot',
    new: false,
    type_id: typesIds.passenger,
  },
  {
    brand: 'Volvo',
    model: 'FH16',
    year: 2023,
    color: 'White',
    engine_type: 'diesel',
    bodywork_type: 'semi-truck',
    gear_type: 'automatic',
    new: true,
    type_id: typesIds.trucks,
  },
  {
    brand: 'Ford',
    model: 'F-150',
    year: 2022,
    color: 'Blue',
    engine_type: 'petrol',
    bodywork_type: 'pickup',
    gear_type: 'automatic',
    new: false,
    type_id: typesIds.trucks,
  },
  {
    brand: 'Jeep',
    model: 'Wrangler Rubicon',
    year: 2024,
    color: 'Green',
    engine_type: 'petrol',
    bodywork_type: 'suv',
    gear_type: 'automatic',
    new: true,
    type_id: typesIds.suvs,
  },
  {
    brand: 'Toyota',
    model: 'Land Cruiser 300',
    year: 2025,
    color: 'Black',
    engine_type: 'diesel',
    bodywork_type: 'suv',
    gear_type: 'automatic',
    new: true,
    type_id: typesIds.suvs,
  },
  {
    brand: 'Mazda',
    model: 'CX-5',
    year: 2023,
    color: 'Red',
    engine_type: 'petrol',
    bodywork_type: 'crossover',
    gear_type: 'automatic',
    new: false,
    type_id: typesIds.crossovers,
  },
  {
    brand: 'Hyundai',
    model: 'Ioniq 5',
    year: 2025,
    color: 'Gray',
    engine_type: 'electric',
    bodywork_type: 'crossover',
    gear_type: 'automatic',
    new: true,
    type_id: typesIds.crossovers,
  },
  {
    brand: 'Porsche',
    model: '911 Carrera',
    year: 2024,
    color: 'Yellow',
    engine_type: 'petrol',
    bodywork_type: 'coupe',
    gear_type: 'robot',
    new: true,
    type_id: typesIds.sports,
  },
  {
    brand: 'AM General',
    model: 'HMMWV (Humvee)',
    year: 2018,
    color: 'Olive',
    engine_type: 'diesel',
    bodywork_type: 'armored',
    gear_type: 'automatic',
    new: false,
    type_id: typesIds.military,
  },
  {
    brand: 'Oshkosh',
    model: 'JLTV',
    year: 2022,
    color: 'Sand',
    engine_type: 'diesel',
    bodywork_type: 'armored',
    gear_type: 'automatic',
    new: true,
    type_id: typesIds.military,
  },
  {
    brand: 'Mercedes-Benz',
    model: 'Vision AVTR',
    year: 2025,
    color: 'Silver',
    engine_type: 'electric',
    bodywork_type: 'prototype',
    gear_type: 'automatic',
    new: true,
    type_id: typesIds.concepts,
  },
];
