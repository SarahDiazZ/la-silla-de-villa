import Hero from '../components/Hero'
import Menu from '../components/Menu'

//Temp test data, will replace with Firestore later 
const testMenuItems = [
    {
        id: '1',
        name: 'Taco Al Pastor',
        description: 'Marinated pork with grilled pineapple, onions, cilantro, and our signature salsa',
        price: 12.99,
        category: 'tacos',
        tags: ['popular', 'spicy'],
        spiceLevel: 2
    },
    {
        id: '2',
        name: 'Carne Asada Tacos',
        description: 'Grilled steak with fresh pico de gallo, guacamole, and lime',
        price: 13.99,
        category: 'tacos',
        tags: ['popular'],
        spiceLevel: 1
    },
    {
        id: '3',
        name: 'Chicken Tinga Tacos',
        description: 'Shredded chicken in smoky chipotle sauce with crema and queso fresco',
        price: 11.99,
        category: 'tacos',
        tags: ['spicy'],
        spiceLevel: 2
    },
    {
        id: '4',
        name: 'Veggie Burrito',
        description: 'Black beans, rice, grilled veggies, cheese, guacamole, and salsa',
        price: 10.99,
        category: 'burritos',
        tags: ['vegetarian', 'popular'],
        spiceLevel: 0
    },
    {
        id: '5',
        name: 'California Burrito',
        description: 'Carne asada, french fries, cheese, guacamole, and sour cream',
        price: 14.99,
        category: 'burritos',
        tags: ['popular'],
        spiceLevel: 1
    },
    {
        id: '6',
        name: 'Quesadilla de Pollo',
        description: 'Grilled chicken, melted cheese, peppers, and onions in a crispy tortilla',
        price: 11.99,
        category: 'quesadillas',
        spiceLevel: 1
    },
    {
        id: '7',
        name: 'Chips & Guacamole',
        description: 'Fresh house-made guacamole with crispy tortilla chips',
        price: 6.99,
        category: 'sides',
        tags: ['vegetarian', 'popular'],
        spiceLevel: 0
    },
    {
        id: '8',
        name: 'Elote',
        description: 'Mexican street corn with mayo, cotija cheese, chili powder, and lime',
        price: 5.99,
        category: 'sides',
        tags: ['vegetarian'],
        spiceLevel: 1
    },
    {
        id: '9',
        name: 'Horchata',
        description: 'Traditional rice-based drink with cinnamon',
        price: 3.99,
        category: 'drinks',
        tags: ['popular'],
        spiceLevel: 0
    },
    {
        id: '10',
        name: 'Jarritos',
        description: 'Mexican soda in various flavors',
        price: 2.99,
        category: 'drinks',
        spiceLevel: 0
    }
]

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <Menu menuItems={testMenuItems}/>
      {/* We'll add more sections here later */}
    </main>
  )
}