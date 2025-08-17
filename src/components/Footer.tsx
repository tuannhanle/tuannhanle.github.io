import Link from 'next/link'
import { Pill, Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin, Heart } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { getFooterData } from '@/lib/data'

const Footer = () => {
  const data = getFooterData()
  
  // Icon mapping
  const iconMap = {
    Facebook,
    Twitter,
    Instagram,
    Linkedin,
    Mail,
    Phone,
    MapPin
  }

  return (
    <footer className="relative overflow-hidden bg-gradient-to-br from-primary-50 to-secondary-50">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-white/5 rounded-full blur-3xl"></div>
      </div>

      <div className="relative border-t border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          {/* Main Footer Content */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            
            {/* Company Info */}
            <div className="lg:col-span-2">
                               <div className="flex items-center space-x-3 mb-6">
                   <div className="glass-primary p-3 rounded-xl shadow-lg">
                     <Pill className="h-8 w-8 text-[#3B82F6]" />
                   </div>
                   <div>
                     <h3 className="text-2xl font-bold text-neutral-900 mb-1">{data.company.name}</h3>
                     <Badge className="glass-badge text-[#3B82F6] font-medium px-3 py-1">
                       {data.company.tagline}
                     </Badge>
                   </div>
                 </div>
              
                 <p className="text-neutral-600 mb-6 leading-relaxed max-w-md">
                   {data.company.description}
                 </p>
              
                             {/* Social Media Links */}
               <div className="flex space-x-4">
                 {data.company.social.map((social, index) => {
                   const IconComponent = iconMap[social.icon as keyof typeof iconMap]
                   return (
                     <Button 
                       key={index}
                       size="sm" 
                       className="glass-primary hover:glass-primary p-3 h-12 w-12 rounded-xl transition-all duration-300 hover:scale-110" 
                       asChild
                     >
                       <Link href={social.href} aria-label={social.name}>
                         <IconComponent className="h-5 w-5 text-[#3B82F6]" />
                       </Link>
                     </Button>
                   )
                 })}
               </div>
            </div>

                         {/* Quick Links */}
             <div>
               <h4 className="text-lg font-semibold text-neutral-900 mb-6 flex items-center">
                 <div className="w-1 h-6 gradient-blue-green rounded-full mr-3"></div>
                 {data.quickLinks.title}
               </h4>
              <ul className="space-y-3">
                {data.quickLinks.links.map((link) => (
                  <li key={link.href}>
                    <Button 
                      variant="link" 
                      className="p-0 h-auto text-neutral-600 hover:text-neutral-900 transition-all duration-300 hover:translate-x-1 glass-link" 
                      asChild
                    >
                      <Link href={link.href}>
                        {link.label}
                      </Link>
                    </Button>
                  </li>
                ))}
              </ul>
            </div>

                         {/* Contact Info */}
             <div>
               <h4 className="text-lg font-semibold text-neutral-900 mb-6 flex items-center">
                 <div className="w-1 h-6 gradient-secondary rounded-full mr-3"></div>
                 {data.contact.title}
               </h4>
               <div className="space-y-4">
                 {data.contact.items.map((item, index) => {
                   const IconComponent = iconMap[item.icon as keyof typeof iconMap]
                   return (
                     <div key={index} className="flex items-start space-x-3 group">
                       <div className="glass-primary p-2 rounded-lg mt-1 group-hover:scale-110 transition-transform duration-300">
                         <IconComponent className="h-4 w-4 text-[#3B82F6]" />
                       </div>
                       <span className="text-neutral-600 text-sm leading-relaxed">
                         {item.value}
                       </span>
                     </div>
                   )
                 })}
               </div>
             </div>
          </div>

                     {/* Newsletter Section */}
           <div className="glass-primary rounded-2xl p-8 mb-12">
             <div className="text-center">
               <h3 className="text-2xl font-bold text-neutral-900 mb-4">{data.newsletter.title}</h3>
               <p className="text-neutral-600 mb-6 max-w-md mx-auto">
                 {data.newsletter.description}
               </p>
               <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                 <input 
                   type="email" 
                   placeholder={data.newsletter.placeholder}
                   className="flex-1 glass-input rounded-xl px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#3B82F6]/50 bg-[#3B82F6]/20 border-[#3B82F6]/30"
                 />
                 <Button className="glass-accent hover:glass-accent px-6 py-3 rounded-xl transition-all duration-300 hover:scale-105 text-[#3B82F6] font-semibold">
                   {data.newsletter.button}
                 </Button>
               </div>
             </div>
           </div>

          {/* Bottom Bar */}
          <div className="border-t border-neutral-200 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
              <p className="text-neutral-500 text-sm flex items-center">
                {data.bottom.copyright}
                <Heart className="h-4 w-4 text-cyan-500 mx-1 animate-pulse" />
                {data.bottom.madeWith}
              </p>
              <div className="flex space-x-6 text-sm">
                {data.bottom.links.map((link) => (
                  <Link 
                    key={link.href}
                    href={link.href} 
                    className="text-neutral-500 hover:text-neutral-900 transition-colors duration-300"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
