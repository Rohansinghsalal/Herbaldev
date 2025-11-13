 
// "use client"

// import { useState, useEffect } from "react"
// import { Menu, X, ShoppingCart, Search, User } from "lucide-react"
// import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
// import { Avatar, AvatarFallback } from "@/components/ui/avatar"

// export default function Header() {
//   const [isOpen, setIsOpen] = useState(false)
//   const [isScrolled, setIsScrolled] = useState(false)

//   useEffect(() => {
//     const handleScroll = () => {
//       setIsScrolled(window.scrollY > 10)
//     }
//     window.addEventListener("scroll", handleScroll)
//     return () => window.removeEventListener("scroll", handleScroll)
//   }, [])

//   return (
//     <header
//             className={`sticky top-0 z-50 transition-all duration-300 ${
//               isScrolled
//                 ? "bg-background border-b border-border"
//                 : "bg-transparent"
//             }`}    >
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         {/* Top Row */}
//         <div className="flex justify-between items-center h-16">
//           {/* Left - Hamburger ONLY when scrolled */}
//           <div className="flex-1 flex items-center">
//             {isScrolled && (
//               <Sheet>
//                 <SheetTrigger asChild>
//                   <button className="p-2 hover:bg-muted/50 rounded-lg transition">
//                     <Menu size={20} className="text-foreground" />
//                   </button>
//                 </SheetTrigger>
//                 <SheetContent side="left" className="w-64">
//                   <nav className="flex flex-col space-y-4 pt-8">
//                     <a href="#" className="block px-3 py-2 text-foreground hover:bg-muted rounded">
//                       Shop
//                     </a>
//                     <a href="#" className="block px-3 py-2 text-foreground hover:bg-muted rounded">
//                       Categories
//                     </a>
//                     <a href="#" className="block px-3 py-2 text-foreground hover:bg-muted rounded">
//                       Blog
//                     </a>
//                     <a href="#" className="block px-3 py-2 text-foreground hover:bg-muted rounded">
//                       About
//                     </a>
//                     <a href="#" className="block px-3 py-2 text-foreground hover:bg-muted rounded">
//                       Contact
//                     </a>
//                   </nav>
//                 </SheetContent>
//               </Sheet>
//             )}
//           </div>

//           {/* Center - Logo */}
//           <div className="flex-shrink-0 flex justify-center">
//             <h1 className="text-2xl font-bold text-primary">Herbal Dev</h1>
//           </div>

//           {/* Right - Actions */}
//           <div className="flex-1 flex items-center justify-end space-x-4">
//             <button className="p-2 hover:bg-muted/50 rounded-lg transition">
//               <Search size={20} className="text-foreground" />
//             </button>
//             <button className="p-2 hover:bg-muted/50 rounded-lg transition">
//               <ShoppingCart size={20} className="text-foreground" />
//             </button>
//             <Avatar className="size-8">
//               <AvatarFallback>
//                 <User size={20} />
//               </AvatarFallback>
//             </Avatar>
//           </div>
//         </div>

//         {/* Bottom Row - Navigation (visible only when not scrolled) */}
//         {!isScrolled && (
//           <div className="hidden md:flex justify-center py-2">
//             <nav className="flex space-x-8 items-center">
//               <a href="#" className="text-foreground hover:text-primary transition">
//                 Shop
//               </a>
//               <a href="#" className="text-foreground hover:text-primary transition">
//                 Categories
//               </a>
//               <a href="#" className="text-foreground hover:text-primary transition">
//                 Blog
//               </a>
//               <a href="#" className="text-foreground hover:text-primary transition">
//                 About
//               </a>
//               <a href="#" className="text-foreground hover:text-primary transition">
//                 Contact
//               </a>
//             </nav>
//           </div>
//         )}
//       </div>
//     </header>
//   )
// }

"use client"

import { useState, useEffect } from "react"
import { Menu, ShoppingCart, Search, User } from "lucide-react"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isHovered, setIsHovered] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const isWhiteBackground = isScrolled || isHovered

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isWhiteBackground 
          ? "bg-white/95 backdrop-blur-md border-b border-gray-200 shadow-sm" 
          : "bg-transparent"
      }`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Row - Always Visible */}
        <div className="flex justify-between items-center h-16">
          {/* Left - Hamburger Menu (ALWAYS VISIBLE) */}
          <div className="flex-1 flex items-center">
            <Sheet>
              <SheetTrigger asChild>
                <button className={`p-2 rounded-lg transition ${
                  isWhiteBackground 
                    ? "hover:bg-gray-100 text-gray-900" 
                    : "hover:bg-white/20 text-white"
                }`}>
                  <Menu size={20} />
                </button>
              </SheetTrigger>
              <SheetContent side="left" className="w-64">
                <nav className="flex flex-col space-y-4 pt-8">
                  <a href="#" className="block px-3 py-2 text-foreground hover:bg-muted rounded">
                    Shop
                  </a>
                  <a href="#" className="block px-3 py-2 text-foreground hover:bg-muted rounded">
                    Categories
                  </a>
                  <a href="#" className="block px-3 py-2 text-foreground hover:bg-muted rounded">
                    Blog
                  </a>
                  <a href="#" className="block px-3 py-2 text-foreground hover:bg-muted rounded">
                    About
                  </a>
                  <a href="#" className="block px-3 py-2 text-foreground hover:bg-muted rounded">
                    Contact
                  </a>
                </nav>
              </SheetContent>
            </Sheet>
          </div>

          {/* Center - Logo */}
          <div className="flex-shrink-0 flex justify-center">
            <h1 className={`text-2xl font-bold transition-colors duration-300 ${
              isWhiteBackground ? "text-gray-900" : "text-white"
            }`}>
              Herbal Dev
            </h1>
          </div>

          {/* Right - Actions */}
          <div className="flex-1 flex items-center justify-end space-x-4">
            <button className={`p-2 rounded-lg transition ${
              isWhiteBackground 
                ? "hover:bg-gray-100 text-gray-900" 
                : "hover:bg-white/20 text-white"
            }`}>
              <Search size={20} />
            </button>
            <button className={`p-2 rounded-lg transition ${
              isWhiteBackground 
                ? "hover:bg-gray-100 text-gray-900" 
                : "hover:bg-white/20 text-white"
            }`}>
              <ShoppingCart size={20} />
            </button>
            <Avatar className={`size-8 transition-colors duration-300 ${
              isWhiteBackground ? "bg-gray-200" : "bg-white/20"
            }`}>
              <AvatarFallback className={isWhiteBackground ? "text-gray-700" : "text-white"}>
                <User size={16} />
              </AvatarFallback>
            </Avatar>
          </div>
        </div>

        {/* Bottom Row - Navigation (ONLY VISIBLE WHEN AT TOP) */}
        {!isScrolled && (
          <div className={`hidden md:flex justify-center py-2 transition-all duration-300 ${
            isHovered ? "opacity-100" : "opacity-90"
          }`}>
            <nav className="flex space-x-8 items-center">
              <a href="#" className={`hover:text-primary transition ${
                isWhiteBackground ? "text-gray-900" : "text-white"
              }`}>
                Shop
              </a>
              <a href="#" className={`hover:text-primary transition ${
                isWhiteBackground ? "text-gray-900" : "text-white"
              }`}>
                Categories
              </a>
              <a href="#" className={`hover:text-primary transition ${
                isWhiteBackground ? "text-gray-900" : "text-white"
              }`}>
                Blog
              </a>
              <a href="#" className={`hover:text-primary transition ${
                isWhiteBackground ? "text-gray-900" : "text-white"
              }`}>
                About
              </a>
              <a href="#" className={`hover:text-primary transition ${
                isWhiteBackground ? "text-gray-900" : "text-white"
              }`}>
                Contact
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}