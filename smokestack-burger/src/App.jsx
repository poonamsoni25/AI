import React, { useState, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, PerspectiveCamera, Environment, ContactShadows, Float } from '@react-three/drei'
import * as THREE from 'three'
import { motion } from 'framer-motion'
import { ShoppingCart, Instagram, Facebook, Twitter, Mail, Phone, MapPin, ChevronDown, Plus, Minus } from 'lucide-react'

// 3D Burger Component
function Bun({ position, scale = [1, 1, 1], color = '#D2691E', topBun = false }) {
  return (
    <group position={position} scale={scale}>
      <mesh castShadow receiveShadow>
        {topBun ? (
          <sphereGeometry args={[0.5, 32, 32, 0, Math.PI * 2, 0, Math.PI / 2]} />
        ) : (
          <cylinderGeometry args={[0.5, 0.5, 0.15, 32]} />
        )}
        <meshStandardMaterial color={color} roughness={0.8} />
      </mesh>
      {/* Sesame seeds */}
      {topBun && [...Array(20)].map((_, i) => (
        <mesh
          key={i}
          position={[
            (Math.random() - 0.5) * 0.6,
            0.48,
            (Math.random() - 0.5) * 0.6
          ]}
          rotation={[Math.random() * Math.PI, Math.random() * Math.PI, 0]}
        >
          <sphereGeometry args={[0.02, 8, 8]} />
          <meshStandardMaterial color="#F4D03F" />
        </mesh>
      ))}
    </group>
  )
}

function Patty({ position }) {
  return (
    <mesh position={position} castShadow receiveShadow>
      <cylinderGeometry args={[0.52, 0.52, 0.12, 32]} />
      <meshStandardMaterial color="#4A2C2A" roughness={0.9} />
    </mesh>
  )
}

function Cheese({ position }) {
  return (
    <group position={position}>
      <mesh castShadow>
        <cylinderGeometry args={[0.55, 0.55, 0.05, 32]} />
        <meshStandardMaterial color="#FFD700" roughness={0.3} metalness={0.1} transparent opacity={0.9} />
      </mesh>
      {/* Dripping cheese */}
      {[0, 1, 2, 3].map((i) => (
        <mesh
          key={i}
          position={[
            Math.cos(i * Math.PI / 2) * 0.4,
            -0.08,
            Math.sin(i * Math.PI / 2) * 0.4
          ]}
          rotation={[Math.PI / 4, 0, i * Math.PI / 2]}
        >
          <boxGeometry args={[0.08, 0.15, 0.05]} />
          <meshStandardMaterial color="#FFD700" roughness={0.3} />
        </mesh>
      ))}
    </group>
  )
}

function Lettuce({ position }) {
  return (
    <mesh position={position} castShadow>
      <cylinderGeometry args={[0.58, 0.55, 0.08, 32]} />
      <meshStandardMaterial color="#228B22" roughness={0.8} />
    </mesh>
  )
}

function Tomato({ position }) {
  return (
    <mesh position={position} castShadow>
      <cylinderGeometry args={[0.53, 0.53, 0.1, 32]} />
      <meshStandardMaterial color="#DC143C" roughness={0.6} />
    </mesh>
  )
}

function Burger({ ingredients, ...props }) {
  const groupRef = useRef()
  
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += 0.005
    }
  })

  const burgerComponents = []
  let yPos = -0.5

  // Bottom bun
  burgerComponents.push(<Bun key="bottom-bun" position={[0, yPos, 0]} />)
  yPos += 0.15

  // Add ingredients based on selection
  if (ingredients.includes('patty')) {
    burgerComponents.push(<Patty key="patty1" position={[0, yPos, 0]} />)
    yPos += 0.12
  }
  
  if (ingredients.includes('cheese')) {
    burgerComponents.push(<Cheese key="cheese" position={[0, yPos, 0]} />)
    yPos += 0.08
  }
  
  if (ingredients.includes('lettuce')) {
    burgerComponents.push(<Lettuce key="lettuce" position={[0, yPos, 0]} />)
    yPos += 0.08
  }
  
  if (ingredients.includes('tomato')) {
    burgerComponents.push(<Tomato key="tomato" position={[0, yPos, 0]} />)
    yPos += 0.1
  }
  
  if (ingredients.includes('double')) {
    burgerComponents.push(<Patty key="patty2" position={[0, yPos, 0]} />)
    yPos += 0.12
    burgerComponents.push(<Cheese key="cheese2" position={[0, yPos, 0]} />)
    yPos += 0.08
  }

  // Top bun
  burgerComponents.push(<Bun key="top-bun" position={[0, yPos + 0.2, 0]} topBun />)

  return (
    <group ref={groupRef} {...props}>
      {burgerComponents}
    </group>
  )
}

// Floating particles component
function Particles({ count = 50 }) {
  const mesh = useRef()
  
  const particles = React.useMemo(() => {
    const temp = []
    for (let i = 0; i < count; i++) {
      temp.push({
        position: [(Math.random() - 0.5) * 10, Math.random() * 8 - 2, (Math.random() - 0.5) * 10],
        speed: Math.random() * 0.02 + 0.01,
        size: Math.random() * 0.05 + 0.02,
      })
    }
    return temp
  }, [count])

  useFrame(() => {
    if (mesh.current) {
      particles.forEach((particle, i) => {
        particle.position[1] += particle.speed
        if (particle.position[1] > 6) {
          particle.position[1] = -2
        }
      })
    }
  })

  return (
    <group ref={mesh}>
      {particles.map((particle, i) => (
        <mesh key={i} position={particle.position}>
          <sphereGeometry args={[particle.size, 8, 8]} />
          <meshStandardMaterial color="#D4A017" transparent opacity={0.6} />
        </mesh>
      ))}
    </group>
  )
}

// Fries Box 3D Component
function FriesBox() {
  const groupRef = useRef()
  
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.2
    }
  })

  return (
    <group ref={groupRef}>
      {/* Box */}
      <mesh castShadow>
        <boxGeometry args={[0.8, 1, 0.6]} />
        <meshStandardMaterial color="#DC143C" roughness={0.7} />
      </mesh>
      {/* Logo area */}
      <mesh position={[0, 0.2, 0.31]}>
        <planeGeometry args={[0.5, 0.3]} />
        <meshStandardMaterial color="#F5F0E6" />
      </mesh>
      {/* Fries sticking out */}
      {[...Array(8)].map((_, i) => (
        <mesh
          key={i}
          position={[(i % 4 - 1.5) * 0.15, 0.6 + Math.random() * 0.3, (Math.floor(i / 4) - 0.5) * 0.2]}
          rotation={[0.1, 0, (Math.random() - 0.5) * 0.3]}
        >
          <boxGeometry args={[0.08, 0.5, 0.08]} />
          <meshStandardMaterial color="#FFD700" roughness={0.6} />
        </mesh>
      ))}
    </group>
  )
}

// Navigation Component
function Navigation() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-charcoal-black/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          className="font-condensed text-2xl md:text-3xl text-mustard-yellow tracking-wider"
        >
          SMOKESTACK BURGER CO.
        </motion.div>
        <motion.button
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          className="relative bg-mustard-yellow text-charcoal-black px-6 py-2 rounded-full font-bold hover:bg-yellow-400 transition-colors"
        >
          <ShoppingCart className="inline w-5 h-5 mr-2" />
          Cart
        </motion.button>
      </div>
    </nav>
  )
}

// Hero Section
function HeroSection() {
  return (
    <section id="hero" className="relative min-h-screen gradient-bg overflow-hidden">
      <div className="absolute inset-0">
        <Canvas>
          <PerspectiveCamera makeDefault position={[0, 0, 6]} />
          <ambientLight intensity={0.5} />
          <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} castShadow />
          <pointLight position={[-10, -10, -10]} intensity={0.5} color="#8B1E1E" />
          <Float speed={2} rotationIntensity={0.3} floatIntensity={0.5}>
            <Burger ingredients={['patty', 'cheese', 'lettuce', 'tomato']} position={[0, 0, 0]} />
          </Float>
          <Particles count={30} />
          <ContactShadows resolution={1024} scale={10} blur={2} opacity={0.5} far={10} color="#000000" />
          <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.5} />
        </Canvas>
      </div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-32 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center md:text-left md:w-1/2"
        >
          <h1 className="font-condensed text-5xl md:text-7xl lg:text-8xl text-cream-white mb-6 leading-tight">
            STACKED HIGH.<br />
            <span className="text-mustard-yellow text-glow">FIRED FRESH.</span>
          </h1>
          <p className="text-xl md:text-2xl text-cream-white/80 mb-8 max-w-lg">
            Premium burgers crafted with passion, grilled to perfection. Experience the smokestack difference.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="btn-primary text-lg"
          >
            ORDER NOW
          </motion.button>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
      >
        <ChevronDown className="w-8 h-8 text-mustard-yellow animate-bounce" />
      </motion.div>
    </section>
  )
}

// Menu Data
const menuItems = [
  {
    id: 1,
    name: "The Original Smokestack",
    description: "Single patty, American cheese, lettuce, tomato, our signature smoke sauce",
    price: "$12.99",
    image: "🍔"
  },
  {
    id: 2,
    name: "Smokestack Double",
    description: "Double patties, double cheese, bacon, caramelized onions",
    price: "$16.99",
    image: "🍔"
  },
  {
    id: 3,
    name: "Inferno Crunch",
    description: "Spicy jalapeños, pepper jack cheese, chipotle mayo, fiery hot sauce",
    price: "$14.99",
    image: "🌶️"
  },
  {
    id: 4,
    name: "Loaded Cheese Fries",
    description: "Crispy fries smothered in cheese sauce, bacon bits, green onions",
    price: "$8.99",
    image: "🍟"
  },
  {
    id: 5,
    name: "Classic Smash",
    description: "Smashed patty, pickles, onions, mustard, ketchup on brioche",
    price: "$11.99",
    image: "🍔"
  },
  {
    id: 6,
    name: "BBQ Bacon Bliss",
    description: "BBQ sauce, crispy bacon, onion rings, cheddar cheese",
    price: "$15.99",
    image: "🥓"
  }
]

// Menu Section
function MenuSection() {
  return (
    <section id="menu" className="py-20 bg-charcoal-black">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-condensed text-4xl md:text-6xl text-mustard-yellow mb-4">OUR MENU</h2>
          <p className="text-cream-white/70 text-lg max-w-2xl mx-auto">
            Every burger is a masterpiece. Choose your weapon.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {menuItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="card-hover bg-gradient-to-br from-smoke-red to-smoke-dark-red rounded-2xl p-6 cursor-pointer"
            >
              <div className="text-6xl mb-4">{item.image}</div>
              <h3 className="font-condensed text-2xl text-cream-white mb-2">{item.name}</h3>
              <p className="text-cream-white/70 mb-4">{item.description}</p>
              <div className="flex justify-between items-center">
                <span className="text-2xl font-bold text-mustard-yellow">{item.price}</span>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="bg-mustard-yellow text-charcoal-black px-6 py-2 rounded-full font-bold hover:bg-yellow-400 transition-colors"
                >
                  ADD TO CART
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

// About Section
function AboutSection() {
  return (
    <section id="about" className="py-20 gradient-bg">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="font-condensed text-4xl md:text-6xl text-mustard-yellow mb-6">OUR STORY</h2>
            <p className="text-cream-white/80 text-lg mb-6 leading-relaxed">
              Founded in 2015, Smokestack Burger Co. started with a simple mission: create the perfect burger. 
              We source premium beef, bake our buns fresh daily, and craft our sauces in-house.
            </p>
            <p className="text-cream-white/80 text-lg mb-8 leading-relaxed">
              Every patty is hand-formed, seasoned with our secret blend, and grilled over open flames 
              to lock in that smoky flavor that keeps our customers coming back.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-secondary"
            >
              LEARN MORE
            </motion.button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="h-96 relative"
          >
            <Canvas>
              <PerspectiveCamera makeDefault position={[0, 0, 4]} />
              <ambientLight intensity={0.6} />
              <spotLight position={[5, 5, 5]} intensity={1} castShadow />
              <pointLight position={[-5, -5, -5]} intensity={0.3} color="#FFD700" />
              <Float speed={3} rotationIntensity={0.5} floatIntensity={0.3}>
                <FriesBox />
              </Float>
              <ContactShadows resolution={1024} scale={5} blur={2} opacity={0.4} far={5} />
              <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={1} />
            </Canvas>
          </div>
        </div>
      </div>
    </section>
  )
}

// Build Your Own Configurator
function ConfiguratorSection() {
  const [ingredients, setIngredients] = useState(['patty', 'cheese'])
  
  const toggleIngredient = (ingredient) => {
    setIngredients(prev => 
      prev.includes(ingredient) 
        ? prev.filter(i => i !== ingredient)
        : [...prev, ingredient]
    )
  }

  const ingredientOptions = [
    { id: 'patty', label: 'Beef Patty', icon: '🥩' },
    { id: 'cheese', label: 'Cheese', icon: '🧀' },
    { id: 'lettuce', label: 'Lettuce', icon: '🥬' },
    { id: 'tomato', label: 'Tomato', icon: '🍅' },
    { id: 'double', label: 'Make it Double', icon: '🍔' },
  ]

  return (
    <section id="configurator" className="py-20 bg-charcoal-black">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-condensed text-4xl md:text-6xl text-mustard-yellow mb-4">BUILD YOUR OWN SMOKESTACK</h2>
          <p className="text-cream-white/70 text-lg">
            Click ingredients to customize your perfect burger
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="h-96 bg-gradient-to-br from-smoke-red/20 to-smoke-dark-red/20 rounded-2xl p-4"
          >
            <Canvas>
              <PerspectiveCamera makeDefault position={[0, 0, 5]} />
              <ambientLight intensity={0.6} />
              <spotLight position={[10, 10, 10]} intensity={1} castShadow />
              <pointLight position={[-10, -10, -10]} intensity={0.4} color="#8B1E1E" />
              <Float speed={2} rotationIntensity={0.3} floatIntensity={0.5}>
                <Burger ingredients={ingredients} />
              </Float>
              <ContactShadows resolution={1024} scale={8} blur={2} opacity={0.5} far={10} />
              <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={1} />
            </Canvas>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-4"
          >
            {ingredientOptions.map((option) => (
              <motion.button
                key={option.id}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => toggleIngredient(option.id)}
                className={`w-full flex items-center justify-between p-4 rounded-xl transition-all ${
                  ingredients.includes(option.id)
                    ? 'bg-mustard-yellow text-charcoal-black'
                    : 'bg-charcoal-black/50 text-cream-white border border-cream-white/20'
                }`}
              >
                <span className="flex items-center text-lg">
                  <span className="mr-3 text-2xl">{option.icon}</span>
                  {option.label}
                </span>
                {ingredients.includes(option.id) ? (
                  <Minus className="w-6 h-6" />
                ) : (
                  <Plus className="w-6 h-6" />
                )}
              </motion.button>
            ))}

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full btn-primary mt-8 text-lg"
            >
              ADD TO ORDER - $12.99
            </motion.button>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

// Footer Component
function Footer() {
  return (
    <footer className="bg-charcoal-black py-16 border-t border-cream-white/10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div>
            <h3 className="font-condensed text-2xl text-mustard-yellow mb-4">SMOKESTACK BURGER CO.</h3>
            <p className="text-cream-white/60 mb-6">
              Stacked high. Fired fresh. The best burgers in town.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-cream-white/60 hover:text-mustard-yellow transition-colors">
                <Instagram className="w-6 h-6" />
              </a>
              <a href="#" className="text-cream-white/60 hover:text-mustard-yellow transition-colors">
                <Facebook className="w-6 h-6" />
              </a>
              <a href="#" className="text-cream-white/60 hover:text-mustard-yellow transition-colors">
                <Twitter className="w-6 h-6" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-cream-white mb-4">CONTACT</h4>
            <ul className="space-y-3 text-cream-white/60">
              <li className="flex items-center">
                <MapPin className="w-5 h-5 mr-2 text-mustard-yellow" />
                123 Burger Lane, Food City
              </li>
              <li className="flex items-center">
                <Phone className="w-5 h-5 mr-2 text-mustard-yellow" />
                (555) 123-4567
              </li>
              <li className="flex items-center">
                <Mail className="w-5 h-5 mr-2 text-mustard-yellow" />
                hello@smokestackburger.com
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-cream-white mb-4">HOURS</h4>
            <ul className="space-y-2 text-cream-white/60">
              <li>Mon-Thu: 11am - 10pm</li>
              <li>Fri-Sat: 11am - 12am</li>
              <li>Sunday: 12pm - 9pm</li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-cream-white mb-4">NEWSLETTER</h4>
            <p className="text-cream-white/60 mb-4">Get exclusive deals and updates</p>
            <div className="flex">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 bg-charcoal-black border border-cream-white/20 rounded-l-full px-4 py-2 text-cream-white focus:outline-none focus:border-mustard-yellow"
              />
              <button className="bg-mustard-yellow text-charcoal-black px-6 py-2 rounded-r-full font-bold hover:bg-yellow-400 transition-colors">
                JOIN
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-cream-white/10 mt-12 pt-8 text-center text-cream-white/40">
          <p>&copy; 2024 Smokestack Burger Co. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

// Main App Component
function App() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <HeroSection />
      <MenuSection />
      <AboutSection />
      <ConfiguratorSection />
      <Footer />
    </div>
  )
}

export default App
