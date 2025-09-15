'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  CheckCircle, 
  ArrowRight, 
  Sparkles, 
  Image as ImageIcon,
  Home,
  Users,
  Zap,
  Shield,
  Award,
  ChevronRight,
  PlayCircle,
  Download,
  Star,
  TrendingUp,
  Palette,
  Layers,
  Globe
} from 'lucide-react'

// Before/After slider component
function BeforeAfterSlider({ beforeImage, afterImage }: { beforeImage: string; afterImage: string }) {
  const [sliderPosition, setSliderPosition] = useState(50)
  
  return (
    <div className="relative w-full h-[500px] overflow-hidden rounded-xl shadow-2xl">
      {/* After Image (bottom layer) */}
      <div className="absolute inset-0">
        <Image
          src={afterImage}
          alt="Espacio transformado con staging virtual"
          fill
          className="object-cover"
          priority
          sizes="(max-width: 768px) 100vw, 50vw"
        />
      </div>
      
      {/* Before Image (top layer with clip) */}
      <div 
        className="absolute inset-0"
        style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
      >
        <Image
          src={beforeImage}
          alt="Espacio vacío original"
          fill
          className="object-cover"
          priority
          sizes="(max-width: 768px) 100vw, 50vw"
        />
      </div>
      
      {/* Slider line */}
      <div 
        className="absolute top-0 bottom-0 w-1 bg-white shadow-lg cursor-ew-resize z-10"
        style={{ left: `${sliderPosition}%` }}
      >
        <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 left-1/2 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:scale-110 transition-transform">
          <ChevronRight className="w-5 h-5 text-gray-700" />
        </div>
      </div>
      
      {/* Labels */}
      <div className="absolute top-4 left-4 bg-black/70 text-white px-3 py-1 rounded-full text-sm font-medium backdrop-blur-sm">
        Antes
      </div>
      <div className="absolute top-4 right-4 bg-white/90 text-black px-3 py-1 rounded-full text-sm font-medium backdrop-blur-sm">
        Después
      </div>
      
      {/* Slider control */}
      <input
        type="range"
        min="0"
        max="100"
        value={sliderPosition}
        onChange={(e) => setSliderPosition(Number(e.target.value))}
        className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-20"
        aria-label="Comparar antes y después del staging virtual"
      />
    </div>
  )
}

export default function HomePage() {
  const [activeTestimonial, setActiveTestimonial] = useState(0)

  // Auto-rotate testimonials
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % testimonials.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-gray-50 to-white">
      {/* Navigation */}
      <header className="fixed top-0 w-full bg-white/80 backdrop-blur-xl z-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-2">
              <Home className="h-6 w-6 text-blue-600" />
              <span className="text-xl font-bold">VirtualStaging.cl</span>
            </div>
            
            <nav className="hidden md:flex items-center gap-8">
              <Link href="#features" className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">
                Características
              </Link>
              <Link href="#pricing" className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">
                Planes
              </Link>
              <Link href="#enterprise" className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">
                Enterprise
              </Link>
              <Link href="#testimonials" className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">
                Casos de Éxito
              </Link>
              <Link href="#api" className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">
                API
              </Link>
            </nav>
            
            <div className="flex items-center gap-4">
              <Link href="/login">
                <Button variant="ghost" size="sm">
                  Iniciar Sesión
                </Button>
              </Link>
              <Link href="/signup">
                <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                  Prueba Gratis
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      <main className="mt-16">
        {/* Hero Section */}
        <section className="relative py-20 lg:py-32 overflow-hidden">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <Badge className="mb-4 bg-blue-100 text-blue-700 border-blue-200">
                  #1 en Chile 🇨🇱
                </Badge>
                <h1 className="text-5xl lg:text-6xl font-bold tracking-tight mb-6">
                  Virtual Staging para{' '}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600">
                    Profesionales Inmobiliarios
                  </span>
                </h1>
                <p className="text-xl text-gray-600 mb-8">
                  Potencia tu agencia inmobiliaria con staging virtual de IA.
                  Reduce costos 95% y acelera ventas 50%.
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4 mb-8">
                  <Link href="/signup">
                    <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white px-8">
                      Solicitar Demo
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                  <Button size="lg" variant="outline" className="gap-2">
                    <PlayCircle className="h-4 w-4" />
                    Prueba de 14 días
                  </Button>
                </div>
                
                <div className="flex items-center gap-8 text-sm text-gray-600">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <span>Integración API</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <span>Soporte dedicado</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <span>SLA garantizado</span>
                  </div>
                </div>
              </div>
              
              <div className="relative">
                <BeforeAfterSlider
                  beforeImage="https://gpvivienda.com/blog/wp-content/uploads/2023/09/habitacion-vacia-casa-nueva.jpg"
                  afterImage="https://imagedelivery.net/EFgJYG7S6MAeNW67qxT6BQ/6af6e2b2-59af-4672-5426-8455c049a200/public"
                />
                <div className="absolute -bottom-6 -right-6 bg-white rounded-lg shadow-xl p-4 hidden lg:block">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                      <Zap className="h-6 w-6 text-green-600" />
                    </div>
                    <div>
                      <p className="font-semibold">30 segundos</p>
                      <p className="text-sm text-gray-600">Tiempo promedio</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-12 bg-gray-50">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { label: 'Agencias Activas', value: '350+', icon: Users },
                { label: 'Propiedades Mejoradas', value: '50,000+', icon: ImageIcon },
                { label: 'Reducción de Costos', value: '95%', icon: TrendingUp },
                { label: 'Aceleración de Ventas', value: '50%', icon: Star },
              ].map((stat, index) => (
                <div key={index} className="text-center">
                  <stat.icon className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                  <div className="text-3xl font-bold">{stat.value}</div>
                  <div className="text-sm text-gray-600">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-20">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4">
                Todo lo que necesitas para staging profesional
              </h2>
              <p className="text-xl text-gray-600">
                Herramientas potentes para transformar cualquier espacio
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {features.map((feature, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                      <feature.icon className="h-6 w-6 text-blue-600" />
                    </div>
                    <CardTitle>{feature.title}</CardTitle>
                    <CardDescription>{feature.description}</CardDescription>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section id="pricing" className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4">
                Precios simples y transparentes
              </h2>
              <p className="text-xl text-gray-600">
                Elige el plan perfecto para tu negocio
              </p>
            </div>
            
            <div className="w-full">
                <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                  {pricingPlansB2B.map((plan, index) => (
                    <Card key={index} className={plan.featured ? 'border-blue-600 shadow-xl' : ''}>
                      {plan.featured && (
                        <div className="bg-blue-600 text-white text-center py-2 text-sm font-medium">
                          Recomendado
                        </div>
                      )}
                      <CardHeader>
                        <CardTitle>{plan.name}</CardTitle>
                        <div className="mt-4">
                          {plan.price === 'Personalizado' ? (
                            <span className="text-3xl font-bold">{plan.price}</span>
                          ) : (
                            <>
                              <span className="text-4xl font-bold">${plan.price}</span>
                              <span className="text-gray-600 ml-2">CLP/mes</span>
                            </>
                          )}
                        </div>
                        <CardDescription>{plan.description}</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <ul className="space-y-3">
                          {plan.features.map((feature, idx) => (
                            <li key={idx} className="flex items-start gap-2">
                              <CheckCircle className="h-5 w-5 text-green-600 shrink-0 mt-0.5" />
                              <span className="text-sm">{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                      <CardFooter>
                        <Button
                          className={`w-full ${plan.featured ? 'bg-blue-600 hover:bg-blue-700' : ''}`}
                          variant={plan.featured ? 'default' : 'outline'}
                        >
                          {plan.price === 'Personalizado' ? 'Contactar Ventas' : 'Comenzar Prueba'}
                        </Button>
                      </CardFooter>
                    </Card>
                  ))}
                </div>
            </div>
          </div>
        </section>

        {/* Feature Comparison Table */}
        <section className="py-20">
          <div className="max-w-6xl mx-auto px-6">
            <h2 className="text-3xl font-bold text-center mb-12">
              Comparación de Características
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="border-b-2">
                    <th className="text-left p-4">Característica</th>
                    <th className="text-center p-4">Starter</th>
                    <th className="text-center p-4 bg-blue-50">Professional</th>
                    <th className="text-center p-4">Enterprise</th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonFeatures.map((feature, index) => (
                    <tr key={index} className="border-b">
                      <td className="p-4 font-medium">{feature.name}</td>
                      <td className="text-center p-4">
                        {typeof feature.starter === 'boolean' ? (
                          feature.starter ? (
                            <CheckCircle className="h-5 w-5 text-green-600 mx-auto" />
                          ) : (
                            <span className="text-gray-400">-</span>
                          )
                        ) : (
                          <span>{feature.starter}</span>
                        )}
                      </td>
                      <td className="text-center p-4 bg-blue-50">
                        {typeof feature.professional === 'boolean' ? (
                          feature.professional ? (
                            <CheckCircle className="h-5 w-5 text-green-600 mx-auto" />
                          ) : (
                            <span className="text-gray-400">-</span>
                          )
                        ) : (
                          <span className="font-medium">{feature.professional}</span>
                        )}
                      </td>
                      <td className="text-center p-4">
                        {typeof feature.enterprise === 'boolean' ? (
                          feature.enterprise ? (
                            <CheckCircle className="h-5 w-5 text-green-600 mx-auto" />
                          ) : (
                            <span className="text-gray-400">-</span>
                          )
                        ) : (
                          <span>{feature.enterprise}</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section id="testimonials" className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4">
                Casos de Éxito Comprobados
              </h2>
              <p className="text-xl text-gray-600">
                Más de 350 agencias inmobiliarias confían en nuestra plataforma
              </p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              {testimonials.map((testimonial, index) => (
                <Card key={index} className={`transition-all duration-500 ${
                  index === activeTestimonial ? 'shadow-xl scale-105' : 'shadow'
                }`}>
                  <CardHeader>
                    <div className="flex items-center gap-1 mb-2">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                    <CardDescription className="text-base italic">
                      &quot;{testimonial.quote}&quot;
                    </CardDescription>
                  </CardHeader>
                  <CardFooter>
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center">
                        <span className="text-lg font-semibold">
                          {testimonial.author[0]}
                        </span>
                      </div>
                      <div>
                        <p className="font-semibold">{testimonial.author}</p>
                        <p className="text-sm text-gray-600">{testimonial.role}</p>
                        <p className="text-xs text-gray-500">{testimonial.company}</p>
                      </div>
                    </div>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Enterprise Section */}
        <section id="enterprise" className="py-20">
          <div className="max-w-7xl mx-auto px-6">
            <div className="bg-gradient-to-r from-blue-600 to-cyan-600 rounded-3xl p-12 text-white">
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                <div>
                  <Badge className="mb-4 bg-white/20 text-white border-white/30">
                    Para Empresas
                  </Badge>
                  <h2 className="text-4xl font-bold mb-6">
                    Soluciones empresariales a medida
                  </h2>
                  <p className="text-xl mb-8 text-white/90">
                    Potencia tu agencia inmobiliaria con herramientas profesionales 
                    de staging virtual. API, integraciones y soporte dedicado.
                  </p>
                  
                  <div className="grid sm:grid-cols-2 gap-4 mb-8">
                    {enterpriseFeatures.map((feature, index) => (
                      <div key={index} className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                          <feature.icon className="h-5 w-5" />
                        </div>
                        <span className="font-medium">{feature.title}</span>
                      </div>
                    ))}
                  </div>
                  
                  <div className="flex gap-4">
                    <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100">
                      Solicitar Demo
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                    <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                      <Download className="mr-2 h-4 w-4" />
                      Descargar Brochure
                    </Button>
                  </div>
                </div>
                
                <div className="relative">
                  <div className="bg-white/10 backdrop-blur rounded-2xl p-8">
                    <h3 className="text-2xl font-bold mb-6">
                      Beneficios Enterprise
                    </h3>
                    <ul className="space-y-4">
                      {[
                        'Generaciones ilimitadas',
                        'API REST completa',
                        'Soporte prioritario 24/7',
                        'Capacitación para tu equipo',
                        'Facturación personalizada',
                        'SLA garantizado 99.9%',
                        'Marca blanca disponible',
                        'Integraciones personalizadas'
                      ].map((benefit, index) => (
                        <li key={index} className="flex items-center gap-3">
                          <CheckCircle className="h-5 w-5 text-white/80" />
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <h2 className="text-4xl font-bold mb-6">
              Potencia tu Agencia Inmobiliaria
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Únete a más de 350 agencias que ya confían en nosotros.
              Prueba gratis 14 días, sin compromiso.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/signup">
                <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white px-8">
                  Solicitar Demo Personalizada
                  <Sparkles className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Button size="lg" variant="outline">
                Hablar con Especialista
              </Button>
            </div>
            <p className="mt-4 text-sm text-gray-500">
              Configuración en 1 día • Soporte dedicado incluido
            </p>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-gray-900 text-white py-12">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid md:grid-cols-4 gap-8">
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <Home className="h-6 w-6" />
                  <span className="text-xl font-bold">VirtualStaging.cl</span>
                </div>
                <p className="text-gray-400">
                  Transformando espacios vacíos en propiedades vendibles desde 2024.
                </p>
              </div>
              
              <div>
                <h3 className="font-semibold mb-4">Producto</h3>
                <ul className="space-y-2 text-gray-400">
                  <li><Link href="#" className="hover:text-white">Características</Link></li>
                  <li><Link href="#" className="hover:text-white">Precios</Link></li>
                  <li><Link href="#" className="hover:text-white">API</Link></li>
                  <li><Link href="#" className="hover:text-white">Integraciones</Link></li>
                </ul>
              </div>
              
              <div>
                <h3 className="font-semibold mb-4">Empresa</h3>
                <ul className="space-y-2 text-gray-400">
                  <li><Link href="#" className="hover:text-white">Sobre Nosotros</Link></li>
                  <li><Link href="#" className="hover:text-white">Blog</Link></li>
                  <li><Link href="#" className="hover:text-white">Carreras</Link></li>
                  <li><Link href="#" className="hover:text-white">Contacto</Link></li>
                </ul>
              </div>
              
              <div>
                <h3 className="font-semibold mb-4">Legal</h3>
                <ul className="space-y-2 text-gray-400">
                  <li><Link href="#" className="hover:text-white">Privacidad</Link></li>
                  <li><Link href="#" className="hover:text-white">Términos</Link></li>
                  <li><Link href="#" className="hover:text-white">Cookies</Link></li>
                </ul>
              </div>
            </div>
            
            <div className="mt-8 pt-8 border-t border-gray-800 text-center text-gray-400">
              <p>© 2024 VirtualStaging.cl - Todos los derechos reservados</p>
              <p className="mt-2 text-sm">Hecho con ❤️ en Chile 🇨🇱</p>
            </div>
          </div>
        </footer>
      </main>
    </div>
  )
}

// Data
const features = [
  {
    icon: Zap,
    title: 'Generación Ultra Rápida',
    description: 'Transforma espacios en menos de 30 segundos con nuestra tecnología de IA avanzada.'
  },
  {
    icon: Palette,
    title: 'Estilos Personalizados',
    description: 'Crea y guarda tus propios estilos para mantener consistencia en todos tus proyectos.'
  },
  {
    icon: Layers,
    title: 'Procesamiento en Lote',
    description: 'Procesa múltiples habitaciones simultáneamente y ahorra tiempo valioso.'
  },
  {
    icon: Globe,
    title: 'Multi-Ambiente',
    description: 'Interiores, exteriores y espacios comerciales. Un solo lugar para todo.'
  },
  {
    icon: Shield,
    title: 'Seguridad Garantizada',
    description: 'Tus imágenes están protegidas con encriptación de nivel empresarial.'
  },
  {
    icon: Award,
    title: 'Calidad Profesional',
    description: 'Resultados fotorealistas que impresionan a clientes y compradores.'
  }
]


const pricingPlansB2B = [
  {
    name: 'Agency Starter',
    price: '149.990',
    description: 'Para agencias pequeñas',
    features: [
      '250 generaciones/mes',
      'Hasta 3 usuarios',
      'Estilos personalizados',
      'Marca blanca básica',
      'Soporte prioritario',
      'Facturación mensual'
    ],
    featured: false
  },
  {
    name: 'Agency Pro',
    price: '499.990',
    description: 'Para agencias en crecimiento',
    features: [
      '1000 generaciones/mes',
      'Usuarios ilimitados',
      'API completa',
      'Integraciones CRM',
      'Capacitación incluida',
      'SLA 99.9%'
    ],
    featured: true
  },
  {
    name: 'Enterprise',
    price: 'Personalizado',
    description: 'Soluciones a medida',
    features: [
      'Generaciones ilimitadas',
      'Infraestructura dedicada',
      'Integraciones personalizadas',
      'Soporte 24/7',
      'Contrato personalizado',
      'Consultoría incluida'
    ],
    featured: false
  }
]

const comparisonFeatures = [
  { name: 'Generaciones mensuales', starter: '10', professional: '100', enterprise: 'Ilimitadas' },
  { name: 'Resolución máxima', starter: 'HD', professional: '4K', enterprise: '8K' },
  { name: 'Estilos disponibles', starter: '8', professional: '20+', enterprise: 'Ilimitados' },
  { name: 'Estilos personalizados', starter: false, professional: true, enterprise: true },
  { name: 'Procesamiento en lote', starter: false, professional: true, enterprise: true },
  { name: 'API Access', starter: false, professional: 'Básica', enterprise: 'Completa' },
  { name: 'Marca blanca', starter: false, professional: false, enterprise: true },
  { name: 'Soporte', starter: 'Email', professional: 'Prioritario', enterprise: '24/7' },
  { name: 'Usuarios', starter: '1', professional: '5', enterprise: 'Ilimitados' },
  { name: 'Almacenamiento', starter: '10GB', professional: '100GB', enterprise: 'Ilimitado' }
]

const testimonials = [
  {
    quote: "VirtualStaging.cl transformó completamente mi forma de vender propiedades. Ahora cierro ventas 50% más rápido.",
    author: "María González",
    role: "Corredora de Propiedades",
    company: "RE/MAX Chile"
  },
  {
    quote: "La calidad es impresionante y el ahorro en costos es real. Ya no necesitamos staging físico para nuestros proyectos.",
    author: "Carlos Rodríguez",
    role: "Director Comercial",
    company: "Inmobiliaria Aconcagua"
  },
  {
    quote: "La API es robusta y la integración con nuestro CRM fue perfecta. El soporte técnico es excepcional.",
    author: "Andrea Silva",
    role: "CTO",
    company: "PropTech Solutions"
  }
]

const enterpriseFeatures = [
  { icon: Users, title: 'Usuarios ilimitados' },
  { icon: Shield, title: 'SLA 99.9%' },
  { icon: Zap, title: 'API completa' },
  { icon: Award, title: 'Soporte 24/7' }
]