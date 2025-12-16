"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import { useAuth } from "@/lib/auth-context"
import { DashboardSidebar } from "@/components/dashboard/sidebar"
import { DashboardHeader } from "@/components/dashboard/header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { DISCIPLINAS, CURSOS } from "@/lib/mock-data"
import { BookMarked, Search, Plus, BookOpen, Clock, Award } from "lucide-react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export default function AdminDisciplinasPage() {
  const router = useRouter()
  const { user, isAuthenticated } = useAuth()
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCurso, setSelectedCurso] = useState("all")

  useEffect(() => {
    if (!isAuthenticated || user?.type !== "admin") {
      router.push("/")
    }
  }, [isAuthenticated, user, router])

  if (!isAuthenticated || user?.type !== "admin") {
    return null
  }

  const filteredDisciplinas = DISCIPLINAS.filter((disc) => {
    const matchesSearch = disc.nome.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCurso = selectedCurso === "all" || disc.cursoId === selectedCurso
    return matchesSearch && matchesCurso
  })

  return (
    <div className="min-h-screen bg-background">
      <DashboardSidebar />
      <div className="ml-64 transition-all duration-300">
        <DashboardHeader />
        <main className="p-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold flex items-center gap-2">
                  <BookMarked className="w-7 h-7 text-primary" />
                  Gestão de Disciplinas
                </h1>
                <p className="text-muted-foreground">Gerir disciplinas e ementas curriculares</p>
              </div>
              <Button className="gap-2">
                <Plus className="w-4 h-4" />
                Nova Disciplina
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
              <Card>
                <CardContent className="p-4 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                    <BookOpen className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">{DISCIPLINAS.length}</p>
                    <p className="text-xs text-muted-foreground">Total Disciplinas</p>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-secondary/10 flex items-center justify-center">
                    <Award className="w-5 h-5 text-secondary" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">{DISCIPLINAS.filter((d) => d.tipo === "Nuclear").length}</p>
                    <p className="text-xs text-muted-foreground">Nucleares</p>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
                    <Clock className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">{DISCIPLINAS.reduce((acc, d) => acc + d.cargaHoraria, 0)}</p>
                    <p className="text-xs text-muted-foreground">Horas Totais</p>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-success/10 flex items-center justify-center">
                    <BookMarked className="w-5 h-5 text-success" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">{DISCIPLINAS.reduce((acc, d) => acc + d.creditos, 0)}</p>
                    <p className="text-xs text-muted-foreground">Créditos Totais</p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Filters */}
            <Card>
              <CardContent className="p-4">
                <div className="flex flex-col sm:flex-row gap-4">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      placeholder="Pesquisar disciplina..."
                      className="pl-9"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                  </div>
                  <Select value={selectedCurso} onValueChange={setSelectedCurso}>
                    <SelectTrigger className="w-48">
                      <SelectValue placeholder="Curso" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Todos os Cursos</SelectItem>
                      {CURSOS.map((curso) => (
                        <SelectItem key={curso.id} value={curso.id}>
                          {curso.sigla}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            {/* Table */}
            <Card>
              <CardHeader>
                <CardTitle>Lista de Disciplinas</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="rounded-xl border border-border overflow-hidden">
                  <table className="w-full">
                    <thead>
                      <tr className="bg-muted/50">
                        <th className="text-left py-3 px-4 font-semibold">Disciplina</th>
                        <th className="text-left py-3 px-4 font-semibold">Curso</th>
                        <th className="text-center py-3 px-4 font-semibold">Ano</th>
                        <th className="text-center py-3 px-4 font-semibold">C. Horária</th>
                        <th className="text-center py-3 px-4 font-semibold">Créditos</th>
                        <th className="text-center py-3 px-4 font-semibold">Tipo</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredDisciplinas.map((disc) => {
                        const curso = CURSOS.find((c) => c.id === disc.cursoId)
                        return (
                          <tr key={disc.id} className="border-t border-border hover:bg-muted/30">
                            <td className="py-3 px-4">
                              <div>
                                <p className="font-medium">{disc.nome}</p>
                                <p className="text-xs text-muted-foreground">{disc.sigla}</p>
                              </div>
                            </td>
                            <td className="py-3 px-4">
                              <Badge variant="outline">{curso?.sigla}</Badge>
                            </td>
                            <td className="text-center py-3 px-4">{disc.ano}º</td>
                            <td className="text-center py-3 px-4">{disc.cargaHoraria}h</td>
                            <td className="text-center py-3 px-4">{disc.creditos}</td>
                            <td className="text-center py-3 px-4">
                              <Badge
                                className={
                                  disc.tipo === "Nuclear"
                                    ? "bg-primary/20 text-primary border-0"
                                    : "bg-muted text-muted-foreground border-0"
                                }
                              >
                                {disc.tipo}
                              </Badge>
                            </td>
                          </tr>
                        )
                      })}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </main>
      </div>
    </div>
  )
}
