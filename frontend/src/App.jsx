import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { 
  BookOpen, 
  Plus, 
  Sparkles, 
  DollarSign, 
  Image as ImageIcon, 
  GraduationCap, 
  Loader2, 
  AlertCircle, 
  CheckCircle2,
  ExternalLink
} from 'lucide-react'

const PLACEHOLDER_IMAGE = "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&auto=format&fit=crop&q=60"

export default function App() {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [formData, setFormData] = useState({ name: '', price: '', image: '' })
  const [notification, setNotification] = useState(null)

  // Fetch all courses
  async function fetchCourses() {
    try {
      const res = await axios.get("http://localhost:8080/api/courses")
      setData(res.data)
    } catch (err) {
      console.error("Error fetching courses:", err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchCourses()
  }, [])

  // Helper to show a custom Apple-style toast notification
  const showToast = (message, type = 'success') => {
    setNotification({ message, type })
    setTimeout(() => {
      setNotification(null)
    }, 4000)
  }

  // Handle form field updates
  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  // Handle course addition
  async function handleSubmit(e) {
    e.preventDefault()
    
    if (!formData.name.trim()) {
      showToast("Please enter a course name.", "error")
      return
    }
    if (!formData.price.trim()) {
      showToast("Please enter a course price.", "error")
      return
    }

    setSubmitting(true)
    
    const coursePayload = {
      name: formData.name,
      image: formData.image.trim() || PLACEHOLDER_IMAGE,
      price: formData.price
    }

    try {
      const res = await axios.post("http://localhost:8080/api/courses", coursePayload)
      console.log(res.data)
      showToast("Course added successfully!", "success")
      setFormData({ name: '', price: '', image: '' })
      fetchCourses() // automatically reload list
    } catch (err) {
      console.error("Error creating course:", err)
      showToast("Failed to add course. Make sure server is running.", "error")
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-black text-[#f5f5f7] font-sans selection:bg-neutral-800 selection:text-white pb-24 relative overflow-hidden antialiased">
      
      {/* Premium Apple Ambient Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-neutral-900/40 rounded-full blur-[120px] -z-10 pointer-events-none" />

      {/* Custom Frosted Glass Notifications (macOS Style) */}
      {notification && (
        <div className="fixed top-6 right-6 z-50 flex items-center gap-3.5 px-5 py-4 rounded-xl shadow-2xl bg-black/60 border border-white/10 backdrop-blur-2xl animate-in slide-in-from-top-4 duration-300 max-w-sm">
          {notification.type === 'error' ? (
            <div className="w-5 h-5 rounded-full bg-red-500/10 flex items-center justify-center shrink-0 border border-red-500/20">
              <AlertCircle className="w-3.5 h-3.5 text-red-400 shrink-0" strokeWidth={1.5} />
            </div>
          ) : (
            <div className="w-5 h-5 rounded-full bg-emerald-500/10 flex items-center justify-center shrink-0 border border-emerald-500/20">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" strokeWidth={1.5} />
            </div>
          )}
          <span className="text-sm font-medium tracking-tight text-white">{notification.message}</span>
        </div>
      )}

      {/* Apple Header / Navigation */}
      <header className="border-b border-neutral-900 bg-black/80 backdrop-blur-xl sticky top-0 z-40">
        <div className="max-w-5xl mx-auto px-6 h-12 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-6 h-6 rounded-md bg-neutral-900 flex items-center justify-center border border-neutral-800">
              <GraduationCap className="w-4 h-4 text-white" strokeWidth={1.5} />
            </div>
            <span className="font-semibold text-sm tracking-tight text-white">
              EduSphere
            </span>
          </div>
          <div className="flex items-center gap-5">
            <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-neutral-900 border border-neutral-850 text-neutral-400 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-neutral-400 animate-pulse" />
              API Connected
            </span>
            <span className="text-xs font-normal text-neutral-500">
              {data.length} Course{data.length !== 1 ? 's' : ''}
            </span>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 pt-12">
        
        {/* Main Dashboard Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start mb-20">
          
          {/* Form Card (3 Columns on Large Screens) */}
          <div className="lg:col-span-3">
            <Card className="bg-[#0c0c0d] border-neutral-900 rounded-2xl shadow-none p-6 space-y-6">
              <div className="space-y-1">
                <CardTitle className="text-lg font-medium text-white flex items-center gap-2">
                  <Sparkles className="w-4.5 h-4.5 text-neutral-400" strokeWidth={1.5} />
                  Add Course
                </CardTitle>
                <CardDescription className="text-xs text-neutral-500 font-normal">
                  Create a new entry for the global curriculum catalog.
                </CardDescription>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="space-y-1.5">
                  <Label htmlFor="name" className="text-xs text-neutral-400 font-normal">Course Name</Label>
                  <Input 
                    id="name"
                    name="name"
                    type="text" 
                    placeholder="e.g., Swift Development with SwiftUI" 
                    value={formData.name}
                    onChange={handleInputChange}
                    className="bg-[#050505] border-neutral-850 text-white rounded-lg h-9 text-sm placeholder:text-neutral-700 focus-visible:ring-0 focus-visible:border-neutral-500 focus-visible:ring-offset-0 transition-colors"
                  />
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="price" className="text-xs text-neutral-400 font-normal">Course Price</Label>
                  <div className="relative">
                    <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-600" strokeWidth={1.5} />
                    <Input 
                      id="price"
                      name="price"
                      type="text" 
                      placeholder="99.99" 
                      value={formData.price}
                      onChange={handleInputChange}
                      className="bg-[#050505] border-neutral-850 text-white pl-9 rounded-lg h-9 text-sm placeholder:text-neutral-700 focus-visible:ring-0 focus-visible:border-neutral-500 transition-colors"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="image" className="text-xs text-neutral-400 font-normal">Course Image URL</Label>
                  <div className="relative">
                    <ImageIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-600" strokeWidth={1.5} />
                    <Input 
                      id="image"
                      name="image"
                      type="text" 
                      placeholder="https://images.unsplash.com/photo..." 
                      value={formData.image}
                      onChange={handleInputChange}
                      className="bg-[#050505] border-neutral-850 text-white pl-9 rounded-lg h-9 text-sm placeholder:text-neutral-700 focus-visible:ring-0 focus-visible:border-neutral-500 transition-colors"
                    />
                  </div>
                </div>

                <Button 
                  type="submit" 
                  disabled={submitting} 
                  className="w-full h-9 mt-1 bg-white hover:bg-neutral-200 text-black font-medium text-xs rounded-lg cursor-pointer transition-all active:scale-[0.99] disabled:opacity-50"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      Saving Module
                    </>
                  ) : (
                    <>
                      <Plus className="w-3.5 h-3.5 mr-1" strokeWidth={1.5} />
                      Add to Directory
                    </>
                  )}
                </Button>
              </form>
            </Card>
          </div>

          {/* Live Preview Card (2 Columns on Large Screens) */}
          <div className="lg:col-span-2 space-y-2.5">
            <span className="text-[10px] font-semibold uppercase tracking-wider text-neutral-500 block px-1">
              Live Preview
            </span>
            <div className="group rounded-2xl overflow-hidden bg-[#0c0c0d] border border-neutral-900 shadow-none transition-all duration-300 relative">
              <div className="aspect-video w-full overflow-hidden bg-black flex items-center justify-center relative border-b border-neutral-950">
                <img 
                  src={formData.image.trim() || PLACEHOLDER_IMAGE} 
                  alt="Live Preview" 
                  onError={(e) => { e.target.src = PLACEHOLDER_IMAGE }}
                  className="w-full h-full object-cover opacity-90 group-hover:scale-[1.02] transition-transform duration-700 ease-out"
                />
              </div>
              <div className="p-5 space-y-4">
                <div className="space-y-1.5">
                  <div className="flex justify-between items-start gap-3">
                    <h3 className="font-medium text-sm text-white line-clamp-1">
                      {formData.name.trim() || "Course Title Preview"}
                    </h3>
                    <span className="shrink-0 text-[11px] font-medium px-2 py-0.5 rounded-full bg-white/10 text-white border border-white/5">
                      {formData.price.trim() ? `$${formData.price}` : "$0.00"}
                    </span>
                  </div>
                  <p className="text-xs text-neutral-500 leading-relaxed font-light">
                    Real-time layout simulation. Watch typography and visuals sync as you input credentials.
                  </p>
                </div>
                <div className="pt-3.5 flex items-center justify-between border-t border-neutral-900">
                  <span className="text-[10px] text-neutral-500 flex items-center gap-1.5">
                    <BookOpen className="w-3.5 h-3.5 text-neutral-400" strokeWidth={1.5} />
                    Preview Mode
                  </span>
                  <Button variant="ghost" size="sm" className="text-[11px] text-neutral-400 hover:text-white p-0 h-auto cursor-not-allowed">
                    Details
                    <ExternalLink className="w-3 h-3 ml-1 text-neutral-500" strokeWidth={1.5} />
                  </Button>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Course Directory Header */}
        <div className="flex items-center justify-between border-t border-neutral-900 pt-10 pb-8">
          <div className="space-y-1">
            <h2 className="text-lg font-medium tracking-tight text-white flex items-center gap-2">
              <GraduationCap className="w-5 h-5 text-neutral-400" strokeWidth={1.5} />
              Curriculum Directory
            </h2>
            <p className="text-xs text-neutral-500 font-light">
              Explore self-paced study modules and design tutorials.
            </p>
          </div>
          <span className="text-[10px] font-medium px-2 py-0.5 rounded bg-[#0c0c0d] border border-neutral-900 text-neutral-400">
            {data.length} Active Module{data.length !== 1 ? 's' : ''}
          </span>
        </div>

        {/* Grid of All Courses */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((n) => (
              <div key={n} className="rounded-2xl overflow-hidden bg-[#0c0c0d] border border-neutral-900 p-5 space-y-4 animate-pulse">
                <div className="aspect-video w-full rounded-lg bg-black/60" />
                <div className="h-4 bg-black/60 rounded w-2/3" />
                <div className="h-3.5 bg-black/60 rounded w-1/4" />
                <div className="h-7 bg-black/60 rounded w-full pt-2" />
              </div>
            ))}
          </div>
        ) : data.length === 0 ? (
          <Card className="bg-transparent border-neutral-900 border-dashed text-center p-12 max-w-sm mx-auto mt-4 rounded-2xl">
            <CardContent className="space-y-4 p-0">
              <div className="w-10 h-10 rounded-full bg-neutral-900 flex items-center justify-center mx-auto border border-neutral-855 text-neutral-500">
                <BookOpen className="w-5 h-5" strokeWidth={1.5} />
              </div>
              <div className="space-y-1">
                <h3 className="font-medium text-sm text-neutral-300">No courses listed</h3>
                <p className="text-xs text-neutral-500 font-light">
                  Upload courses from the editor form.
                </p>
              </div>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {data.map((item) => (
              <div 
                key={item.id} 
                className="group flex flex-col rounded-2xl overflow-hidden bg-[#0c0c0d] border border-neutral-900 hover:border-neutral-800 transition-all duration-300 relative"
              >
                {/* Course Image */}
                <div className="aspect-video w-full overflow-hidden bg-black relative border-b border-neutral-950">
                  <img 
                    src={item.image || PLACEHOLDER_IMAGE} 
                    alt={item.name} 
                    onError={(e) => { e.target.src = PLACEHOLDER_IMAGE }}
                    className="w-full h-full object-cover opacity-90 group-hover:scale-[1.02] transition-transform duration-700 ease-out"
                  />
                </div>
                
                {/* Course Info */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-1.5">
                    <div className="flex justify-between items-start gap-3">
                      <h3 className="font-medium text-sm text-white line-clamp-2 leading-normal">
                        {item.name}
                      </h3>
                      <span className="shrink-0 text-[11px] font-medium px-2 py-0.5 rounded-full bg-white/10 text-white border border-white/5">
                        ${item.price}
                      </span>
                    </div>
                  </div>

                  {/* Footer Action */}
                  <div className="pt-3.5 flex items-center justify-between border-t border-neutral-950">
                    <span className="text-[10px] text-neutral-500 flex items-center gap-1.5 font-light">
                      <BookOpen className="w-3.5 h-3.5 text-neutral-400" strokeWidth={1.5} />
                      Course Module
                    </span>
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="text-[11px] h-7 px-3 border-neutral-800 text-neutral-300 hover:bg-neutral-900 hover:text-white cursor-pointer rounded-lg transition-colors"
                    >
                      Details
                      <ExternalLink className="w-3 h-3 ml-1 text-neutral-500 shrink-0" strokeWidth={1.5} />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

      </main>

    </div>
  )
}
