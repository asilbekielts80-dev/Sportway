export const products = [
  { id: 'run-01', name: 'Velo Run krossovkasi', category: 'Poyabzal', price: 649000, image: '/products/sneaker.png' },
  { id: 'ball-01', name: 'Match Pro futbol to\u2018pi', category: 'Jihozlar', price: 289000, image: '/products/ball.png' },
  { id: 'dmb-01', name: 'Hex gantellar, 2 \u00d7 5 kg', category: 'Fitnes', price: 459000, image: '/products/dumbbells.png' },
  { id: 'tee-01', name: 'Dry-Fit mashg\u2018ulot futbolkasi', category: 'Kiyim', price: 199000, image: '/products/jersey.png' },
]

export const formatPrice = (value) => `${value.toLocaleString('ru-RU')} so\u2018m`
