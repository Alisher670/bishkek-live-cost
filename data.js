const bishkekDistricts = [
  {
    id: 'south',
    name: 'Южные микрорайоны (Асанбай/12-й)',
    description: 'Жилой район на юге города. Плюсы: близость к предгорьям, паркам и торговым центрам; минусы: пробки в часы пик и более долгая дорога до центра.',
    coords: [42.8221, 74.5684],
    rent: { oneRoom: 30000, twoRoom: 42000, threeRoom: 58000 },
    buyPerSqm: 78000,
    utilities: { summer: 3500, winter: 9000 },
    commuteTime: 30,
    ecologyScore: 7,
    infraScore: 8
  },
  {
    id: 'center',
    name: 'Центр (Золотой квадрат)',
    description: 'Центральный район с деловыми, культурными и торговыми объектами. Плюсы: всё близко и удобно добираться; минусы: дорогая аренда, шум и загруженные улицы.',
    coords: [42.8750, 74.6038],
    rent: { oneRoom: 38000, twoRoom: 55000, threeRoom: 85000 },
    buyPerSqm: 145000,
    utilities: { summer: 4200, winter: 10500 },
    commuteTime: 5,
    ecologyScore: 5,
    infraScore: 10
  },
  {
    id: 'dzhal',
    name: 'Джал',
    description: 'Крупный жилой район с рынками, магазинами и транспортными маршрутами. Плюсы: повседневные услуги рядом и умеренные цены; минусы: плотная застройка и пробки.',
    coords: [42.8467, 74.5506],
    rent: { oneRoom: 25000, twoRoom: 36000, threeRoom: 48000 },
    buyPerSqm: 62000,
    utilities: { summer: 3300, winter: 9500 },
    commuteTime: 35,
    ecologyScore: 5,
    infraScore: 7
  },
  {
    id: 'vostok-5',
    name: 'Восток-5',
    description: 'Жилой микрорайон с многоэтажными домами и локальными магазинами. Плюсы: спокойная среда и удобный выезд на основные улицы; минусы: поездка до центра и загруженность дорог в часы пик.',
    coords: [42.8625, 74.6697],
    rent: { oneRoom: 28000, twoRoom: 40000, threeRoom: 55000 },
    buyPerSqm: 72000,
    utilities: { summer: 3600, winter: 9800 },
    commuteTime: 25,
    ecologyScore: 7,
    infraScore: 8
  },
  {
    id: 'alamudin-1',
    name: 'Аламедин-1',
    description: 'Жилой район с многоэтажной застройкой и базовой инфраструктурой. Плюсы: сравнительно доступное жильё и магазины поблизости; минусы: удалённость от центральных деловых улиц.',
    coords: [42.8757, 74.5378],
    rent: { oneRoom: 24000, twoRoom: 33000, threeRoom: 45000 },
    buyPerSqm: 58000,
    utilities: { summer: 3200, winter: 9200 },
    commuteTime: 35,
    ecologyScore: 6,
    infraScore: 7
  },
  {
    id: 'politekh-10',
    name: 'Политех / 10-й мкр',
    description: 'Оживлённый район рядом с учебными заведениями, магазинами и остановками. Плюсы: хорошая транспортная доступность и выбор услуг; минусы: плотное движение и нехватка парковок.',
    coords: [42.8443, 74.6226],
    rent: { oneRoom: 26000, twoRoom: 37000, threeRoom: 50000 },
    buyPerSqm: 65000,
    utilities: { summer: 3400, winter: 8900 },
    commuteTime: 20,
    ecologyScore: 6,
    infraScore: 8
  },
  {
    id: 'archa-beshik',
    name: 'Арча-Бешик',
    description: 'Южный жилой район ближе к предгорьям. Плюсы: более зелёная и спокойная обстановка; минусы: значительное расстояние до центра и зависимость от транспорта.',
    coords: [42.8230, 74.5550],
    rent: { oneRoom: 26000, twoRoom: 38000, threeRoom: 52000 },
    buyPerSqm: 68000,
    utilities: { summer: 3500, winter: 10500 },
    commuteTime: 35,
    ecologyScore: 8,
    infraScore: 6
  },
  {
    id: 'rabochiy-gorodok',
    name: 'Рабочий городок',
    description: 'Обжитой район с повседневными магазинами и транспортными связями. Плюсы: удобное расположение и умеренные цены; минусы: местами старая застройка, шум и ограниченная парковка.',
    coords: [42.8802, 74.5922],
    rent: { oneRoom: 27000, twoRoom: 39000, threeRoom: 52000 },
    buyPerSqm: 68000,
    utilities: { summer: 3500, winter: 10000 },
    commuteTime: 15,
    ecologyScore: 6,
    infraScore: 8
  }
];