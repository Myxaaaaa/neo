const productsData=[
  {id:'sneak-neo',title:'Кроссовки Neo Pulse',price:7990,category:'Обувь',rating:4.7,desc:'Лёгкая амортизация, сетчатый верх и энергичный силуэт для городской динамики',images:[
    'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1600&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1543508282-6319a3e2621f?q=80&w=1600&auto=format&fit=crop']},
  {id:'head-aurora',title:'Наушники Aurora X',price:12990,category:'Электроника',rating:4.8,desc:'Глубокий бас, активное шумоподавление и 40 часов автономной работы',images:[
    'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?q=80&w=1600&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1518444028784-5bcf8a3d7c5d?q=80&w=1600&auto=format&fit=crop']},
  {id:'watch-zen',title:'Часы Zen Watch',price:9990,category:'Электроника',rating:4.6,desc:'Стильный корпус, мониторинг здоровья и умные уведомления весь день',images:[
    'https://images.unsplash.com/photo-1549388604-817d15aa0110?q=80&w=1600&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1524805444758-089113d48a6d?q=80&w=1600&auto=format&fit=crop']},
  {id:'bag-city',title:'Сумка City Flow',price:5490,category:'Аксессуары',rating:4.5,desc:'Компактная и вместительная, с отделением для ноутбука и магнитной фурнитурой',images:[
    'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=1600&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?q=80&w=1600&auto=format&fit=crop']},
  {id:'tee-cloud',title:'Футболка CloudSoft',price:1990,category:'Одежда',rating:4.4,desc:'Ультрамягкий хлопок, свободная посадка и высокая износостойкость',images:[
    'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?q=80&w=1600&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=1600&auto=format&fit=crop']},
  {id:'hood-nova',title:'Худи Nova Warm',price:3490,category:'Одежда',rating:4.9,desc:'Тёплый флис, регулируемый капюшон и минималистичный крой для города',images:[
    'https://images.unsplash.com/photo-1503342394121-480f3e344a3b?q=80&w=1600&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1539533113208-f6df8cc8b543?q=80&w=1600&auto=format&fit=crop']},
  {id:'cam-lite',title:'Экшн-камера LiteCam',price:15990,category:'Электроника',rating:4.3,desc:'Стабилизация, 4K/60fps и защита от влаги для любых приключений',images:[
    'https://images.unsplash.com/photo-1526178613552-3f4d3a6f2267?q=80&w=1600&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1495707902634-7c3f31fd49e0?q=80&w=1600&auto=format&fit=crop']},
  {id:'gls-sun',title:'Очки SunRay 400',price:2590,category:'Аксессуары',rating:4.2,desc:'Поляризация, лёгкая оправа и защита UV400 для солнечных дней',images:[
    'https://images.unsplash.com/photo-1511499767150-a48a237f0083?q=80&w=1600&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1496865531665-8b93f6068efa?q=80&w=1600&auto=format&fit=crop']},
  {id:'sneak-flux',title:'Кроссовки Flux Runner',price:8990,category:'Обувь',rating:4.6,desc:'Пружинящая подошва и дышащий верх для пробежек и прогулок',images:[
    'https://images.unsplash.com/photo-1543508282-6319a3e2621f?q=80&w=1600&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1600&auto=format&fit=crop']},
  {id:'bag-mini',title:'Сумка Mini Cross',price:3290,category:'Аксессуары',rating:4.4,desc:'Через плечо, регулируемый ремень и карман на молнии',images:[
    'https://images.unsplash.com/photo-1535016120720-40c646be5580?q=80&w=1600&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1600&auto=format&fit=crop']},
  {id:'jack-storm',title:'Куртка StormShell',price:12990,category:'Одежда',rating:4.7,desc:'Ветрозащита, влагозащита и компактный капюшон на случай непогоды',images:[
    'https://images.unsplash.com/photo-1520975922284-4ac21650d069?q=80&w=1600&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1600&auto=format&fit=crop']},
  {id:'lap-slim',title:'Ноутбук Slim 14',price:49990,category:'Электроника',rating:4.5,desc:'Тонкий корпус, батарея на весь день и яркий IPS‑экран',images:[
    'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=1600&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1507208773393-40d9fc670acf?q=80&w=1600&auto=format&fit=crop']},
  {id:'phone-neo',title:'Смартфон Neo S',price:39990,category:'Электроника',rating:4.6,desc:'Быстрый чип, отличная камера и плавный экран 120 Гц',images:[
    'https://images.unsplash.com/photo-1511385348-a52b4a0f2f3e?q=80&w=1600&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?q=80&w=1600&auto=format&fit=crop']},
  {id:'cam-compact',title:'Фотоаппарат Compact M',price:29990,category:'Электроника',rating:4.4,desc:'Лёгкий корпус, светосильный объектив и быстрая фокусировка',images:[
    'https://images.unsplash.com/photo-1495707902634-7c3f31fd49e0?q=80&w=1600&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1474377207190-a7d8b3334068?q=80&w=1600&auto=format&fit=crop']},
  {id:'watch-fit',title:'Часы Fit Pro',price:6990,category:'Электроника',rating:4.3,desc:'Трекинг активности, сон и уведомления в минималистичном корпусе',images:[
    'https://images.unsplash.com/photo-1518444028784-5bcf8a3d7c5d?q=80&w=1600&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1550355291-bbee04a92027?q=80&w=1600&auto=format&fit=crop']},
  {id:'earbuds-air',title:'Вкладыши AirBeat',price:4990,category:'Электроника',rating:4.2,desc:'Компактные, с кейсом на 24 часа и быстрой зарядкой',images:[
    'https://images.unsplash.com/photo-1585386959984-a41552231658?q=80&w=1600&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1583225272832-0f0c0b3b8f7b?q=80&w=1600&auto=format&fit=crop']},
  {id:'sneak-retro',title:'Кроссовки Retro Wave',price:7590,category:'Обувь',rating:4.5,desc:'Ретро‑силуэт с современной подошвой и мягкой стелькой',images:[
    'https://images.unsplash.com/photo-1542216172-3f9171a63bdc?q=80&w=1600&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1600&auto=format&fit=crop']},
  {id:'hood-air',title:'Худи AirLayer',price:3890,category:'Одежда',rating:4.7,desc:'Дышащий трёхслойный материал и аккуратные манжеты',images:[
    'https://images.unsplash.com/photo-1548883354-aa862c2f1d42?q=80&w=1600&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1539533113208-f6df8cc8b543?q=80&w=1600&auto=format&fit=crop']},
  {id:'bag-week',title:'Сумка Weekender',price:6490,category:'Аксессуары',rating:4.6,desc:'Для коротких поездок: объёмная, прочная, со съёмным ремнём',images:[
    'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=1600&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1548438294-1ad5d5f4f063?q=80&w=1600&auto=format&fit=crop']},
  {id:'tee-oversize',title:'Футболка Oversize',price:2290,category:'Одежда',rating:4.4,desc:'Плотная ткань, расслабленный крой и устойчивый цвет',images:[
    'https://images.unsplash.com/photo-1516826957135-700dedea698c?q=80&w=1600&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1520975922284-4ac21650d069?q=80&w=1600&auto=format&fit=crop']},
  {id:'glass-blue',title:'Очки BlueShield',price:2790,category:'Аксессуары',rating:4.1,desc:'Фильтр синего света, защита глаз при работе с экранами',images:[
    'https://images.unsplash.com/photo-1500375592092-40eb2168fd21?q=80&w=1600&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1496865531665-8b93f6068efa?q=80&w=1600&auto=format&fit=crop']},
  {id:'jacket-light',title:'Куртка LightPack',price:10990,category:'Одежда',rating:4.5,desc:'Сверхлёгкая, складывается в карман, влагозащита',images:[
    'https://images.unsplash.com/photo-1520975922284-4ac21650d069?q=80&w=1600&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1600&auto=format&fit=crop']}
]

const categories=[...new Set(productsData.map(p=>p.category))]


