"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { Monitor, Wrench, Cpu, Building2, Zap, Cog, Clock, Users, ArrowRight } from "lucide-react"

const courses = [
  {
    icon: Monitor,
    title: "Informática",
    description: "Programação, redes, bases de dados e sistemas de informação para o mercado digital.",
    duration: "3 Anos",
    students: 450,
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: Zap,
    title: "Eletricidade",
    description: "Instalações elétricas, automação e sistemas de energia renovável.",
    duration: "3 Anos",
    students: 380,
    color: "from-yellow-500 to-orange-500",
  },
  {
    icon: Wrench,
    title: "Mecânica",
    description: "Manutenção industrial, mecânica automóvel e fabricação mecânica.",
    duration: "3 Anos",
    students: 320,
    color: "from-red-500 to-pink-500",
  },
  {
    icon: Building2,
    title: "Construção Civil",
    description: "Projeto, construção e gestão de obras para infraestruturas modernas.",
    duration: "3 Anos",
    students: 290,
    color: "from-green-500 to-emerald-500",
  },
  {
    icon: Cpu,
    title: "Eletrónica",
    description: "Circuitos, microcontroladores e sistemas embarcados.",
    duration: "3 Anos",
    students: 260,
    color: "from-purple-500 to-violet-500",
  },
  {
    icon: Cog,
    title: "Gestão Industrial",
    description: "Administração, logística e gestão de processos produtivos.",
    duration: "3 Anos",
    students: 340,
    color: "from-teal-500 to-cyan-500",
  },
]

export function CoursesSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  return (
    <section id="cursos" className="py-24 bg-background" ref={ref}>
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 bg-secondary/20 rounded-full text-secondary text-sm font-medium mb-4">
            Nossos Cursos
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6 text-balance">
            Formação Técnica de Excelência
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Oferecemos cursos técnicos alinhados com as necessidades do mercado angolano, preparando profissionais
            competentes e inovadores.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course, index) => (
            <motion.div
              key={course.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              className="group cursor-pointer"
            >
              <div className="relative bg-card rounded-2xl p-6 h-full border border-border overflow-hidden hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
                {/* Gradient Background on Hover */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${course.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}
                />

                <div className="relative z-10">
                  <div
                    className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${course.color} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}
                  >
                    <course.icon className="w-8 h-8 text-white" />
                  </div>

                  <h3 className="text-xl font-bold text-foreground mb-3">{course.title}</h3>
                  <p className="text-muted-foreground text-sm mb-5 leading-relaxed">{course.description}</p>

                  <div className="flex items-center gap-4 text-sm text-muted-foreground mb-5">
                    <div className="flex items-center gap-1.5">
                      <Clock className="w-4 h-4" />
                      <span>{course.duration}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Users className="w-4 h-4" />
                      <span>{course.students} alunos</span>
                    </div>
                  </div>

                  <Button
                    variant="ghost"
                    className="group/btn p-0 h-auto font-medium text-primary hover:bg-transparent"
                  >
                    Saber mais
                    <ArrowRight className="ml-2 w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
