import React, { useState } from 'react';
import { Search, Phone, Mail, MapPin, Clock, Star, Stethoscope, Award, Users } from 'lucide-react';

interface Dentist {
  id: number;
  name: string;
  specialty: string;
  address: string;
  phone: string;
  email: string;
  rating: number;
  yearsExperience: number;
  education: string;
  hours: string;
  image: string;
  featured?: boolean;
}

const dentists: Dentist[] = [
  {
    id: 1,
    name: "Dr. Margaret Thompson",
    specialty: "General Dentistry",
    address: "123 Main Street, Town X",
    phone: "(555) 123-4567",
    email: "contact@thompsondentalcare.com",
    rating: 4.9,
    yearsExperience: 15,
    education: "DDS, University of Dental Medicine",
    hours: "Mon-Fri 8AM-6PM",
    image: "https://images.pexels.com/photos/5215024/pexels-photo-5215024.jpeg?auto=compress&cs=tinysrgb&w=300&h=400&fit=crop",
    featured: true
  },
  {
    id: 2,
    name: "Dr. Robert Chen",
    specialty: "Orthodontics",
    address: "456 Oak Avenue, Town X",
    phone: "(555) 234-5678",
    email: "info@chenortho.com",
    rating: 4.8,
    yearsExperience: 12,
    education: "DDS, MSD Orthodontics",
    hours: "Mon-Thu 9AM-5PM",
    image: "https://images.pexels.com/photos/6627613/pexels-photo-6627613.jpeg?auto=compress&cs=tinysrgb&w=300&h=400&fit=crop",
    featured: true
  },
  {
    id: 3,
    name: "Dr. Sarah Williams",
    specialty: "Pediatric Dentistry",
    address: "789 Pine Street, Town X",
    phone: "(555) 345-6789",
    email: "hello@kidssmilescenter.com",
    rating: 4.9,
    yearsExperience: 8,
    education: "DDS, Pediatric Dentistry Certificate",
    hours: "Mon-Fri 8AM-4PM",
    image: "https://images.pexels.com/photos/5327921/pexels-photo-5327921.jpeg?auto=compress&cs=tinysrgb&w=300&h=400&fit=crop"
  },
  {
    id: 4,
    name: "Dr. Michael Rodriguez",
    specialty: "Oral Surgery",
    address: "321 Elm Drive, Town X",
    phone: "(555) 456-7890",
    email: "contact@rodriguezoralsurgery.com",
    rating: 4.7,
    yearsExperience: 20,
    education: "DDS, Oral & Maxillofacial Surgery",
    hours: "Mon-Fri 7AM-3PM",
    image: "https://images.pexels.com/photos/6627340/pexels-photo-6627340.jpeg?auto=compress&cs=tinysrgb&w=300&h=400&fit=crop"
  },
  {
    id: 5,
    name: "Dr. Emily Foster",
    specialty: "Cosmetic Dentistry",
    address: "654 Maple Lane, Town X",
    phone: "(555) 567-8901",
    email: "info@fostersmiles.com",
    rating: 4.8,
    yearsExperience: 10,
    education: "DDS, Aesthetic Dentistry Certificate",
    hours: "Tue-Sat 9AM-6PM",
    image: "https://images.pexels.com/photos/5327656/pexels-photo-5327656.jpeg?auto=compress&cs=tinysrgb&w=300&h=400&fit=crop"
  },
  {
    id: 6,
    name: "Dr. James Patterson",
    specialty: "Periodontics",
    address: "987 Cedar Road, Town X",
    phone: "(555) 678-9012",
    email: "office@pattersonperio.com",
    rating: 4.6,
    yearsExperience: 18,
    education: "DDS, MS Periodontics",
    hours: "Mon-Thu 8AM-5PM",
    image: "https://images.pexels.com/photos/5215019/pexels-photo-5215019.jpeg?auto=compress&cs=tinysrgb&w=300&h=400&fit=crop"
  }
];

function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSpecialty, setSelectedSpecialty] = useState('');

  const specialties = [...new Set(dentists.map(dentist => dentist.specialty))];
  
  const filteredDentists = dentists.filter(dentist => {
    const matchesSearch = dentist.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         dentist.specialty.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSpecialty = selectedSpecialty === '' || dentist.specialty === selectedSpecialty;
    return matchesSearch && matchesSpecialty;
  });

  const featuredDentists = dentists.filter(dentist => dentist.featured);

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-cream-50 to-orange-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-amber-900 via-amber-800 to-orange-900 shadow-2xl">
        <div className="max-w-6xl mx-auto px-4 py-8">
          <div className="text-center">
            <div className="flex justify-center items-center mb-4">
              <Stethoscope className="h-12 w-12 text-amber-100 mr-3" />
              <h1 className="text-4xl font-serif font-bold text-amber-50">
                Town X Dental Directory
              </h1>
            </div>
            <p className="text-xl text-amber-200 font-light">
              Your trusted guide to quality dental care in Town X
            </p>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-amber-100 to-orange-100 py-16 border-b-4 border-amber-200">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-serif font-bold text-amber-900 mb-6">
            Find Your Perfect Dentist
          </h2>
          <p className="text-lg text-amber-700 mb-8 leading-relaxed">
            Discover experienced, trusted dental professionals in Town X. 
            From routine cleanings to specialized treatments, find the right care for your smile.
          </p>
          
          {/* Search Section */}
          <div className="bg-white rounded-xl shadow-lg p-6 mb-8 border-2 border-amber-200">
            <div className="grid md:grid-cols-2 gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-amber-600 h-5 w-5" />
                <input
                  type="text"
                  placeholder="Search by name or specialty..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border-2 border-amber-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 text-amber-900 font-medium"
                />
              </div>
              
              <select
                value={selectedSpecialty}
                onChange={(e) => setSelectedSpecialty(e.target.value)}
                className="w-full px-4 py-3 border-2 border-amber-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 text-amber-900 font-medium bg-white"
              >
                <option value="">All Specialties</option>
                {specialties.map(specialty => (
                  <option key={specialty} value={specialty}>{specialty}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Dentists */}
      <section className="py-16 bg-gradient-to-b from-cream-50 to-amber-50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-serif font-bold text-amber-900 mb-4">
              Featured Dental Professionals
            </h2>
            <div className="w-24 h-1 bg-amber-600 mx-auto rounded-full"></div>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            {featuredDentists.map(dentist => (
              <div key={dentist.id} className="bg-white rounded-xl shadow-lg overflow-hidden border-2 border-amber-200 hover:shadow-xl transition-all duration-300">
                <div className="md:flex">
                  <div className="md:w-1/3">
                    <img 
                      src={dentist.image} 
                      alt={dentist.name}
                      className="w-full h-48 md:h-full object-cover"
                    />
                  </div>
                  <div className="md:w-2/3 p-6">
                    <div className="flex items-start justify-between mb-3">
                      <h3 className="text-xl font-serif font-bold text-amber-900">{dentist.name}</h3>
                      <span className="bg-amber-600 text-white px-2 py-1 rounded text-sm font-semibold">
                        FEATURED
                      </span>
                    </div>
                    <p className="text-amber-700 font-semibold mb-2">{dentist.specialty}</p>
                    <p className="text-amber-600 text-sm mb-3">{dentist.education}</p>
                    
                    <div className="flex items-center mb-2">
                      <div className="flex text-yellow-500 mr-2">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className={`h-4 w-4 ${i < Math.floor(dentist.rating) ? 'fill-current' : ''}`} />
                        ))}
                      </div>
                      <span className="text-amber-700 text-sm font-medium">{dentist.rating} • {dentist.yearsExperience} years experience</span>
                    </div>
                    
                    <div className="flex items-center text-amber-600 text-sm mb-2">
                      <MapPin className="h-4 w-4 mr-1" />
                      <span>{dentist.address}</span>
                    </div>
                    
                    <div className="flex gap-2 mt-4">
                      <a
                        href={`tel:${dentist.phone}`}
                        className="bg-amber-600 hover:bg-amber-700 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors duration-200"
                      >
                        <Phone className="h-4 w-4 inline mr-1" />
                        Call
                      </a>
                      <a
                        href={`mailto:${dentist.email}`}
                        className="bg-orange-600 hover:bg-orange-700 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors duration-200"
                      >
                        <Mail className="h-4 w-4 inline mr-1" />
                        Email
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* All Dentists Directory */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-serif font-bold text-amber-900 mb-4">
              Complete Dental Directory
            </h2>
            <p className="text-amber-700">Browse all dental professionals in Town X</p>
            <div className="w-24 h-1 bg-amber-600 mx-auto rounded-full mt-4"></div>
          </div>
          
          <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-8">
            {filteredDentists.map(dentist => (
              <div key={dentist.id} className="bg-gradient-to-br from-cream-50 to-amber-50 rounded-xl shadow-lg overflow-hidden border-2 border-amber-200 hover:shadow-xl transition-all duration-300">
                <img 
                  src={dentist.image} 
                  alt={dentist.name}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <h3 className="text-xl font-serif font-bold text-amber-900 mb-2">{dentist.name}</h3>
                  <p className="text-amber-700 font-semibold mb-3">{dentist.specialty}</p>
                  
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center text-amber-600 text-sm">
                      <Award className="h-4 w-4 mr-2" />
                      <span>{dentist.education}</span>
                    </div>
                    
                    <div className="flex items-center text-amber-600 text-sm">
                      <Users className="h-4 w-4 mr-2" />
                      <span>{dentist.yearsExperience} years experience</span>
                    </div>
                    
                    <div className="flex items-center text-amber-600 text-sm">
                      <Clock className="h-4 w-4 mr-2" />
                      <span>{dentist.hours}</span>
                    </div>
                    
                    <div className="flex items-center text-amber-600 text-sm">
                      <MapPin className="h-4 w-4 mr-2" />
                      <span>{dentist.address}</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center mb-4">
                    <div className="flex text-yellow-500 mr-2">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className={`h-4 w-4 ${i < Math.floor(dentist.rating) ? 'fill-current' : ''}`} />
                      ))}
                    </div>
                    <span className="text-amber-700 text-sm font-medium">{dentist.rating}</span>
                  </div>
                  
                  <div className="flex gap-2">
                    <a
                      href={`tel:${dentist.phone}`}
                      className="flex-1 bg-amber-600 hover:bg-amber-700 text-white px-4 py-2 rounded-lg text-sm font-semibold text-center transition-colors duration-200"
                    >
                      <Phone className="h-4 w-4 inline mr-1" />
                      Call
                    </a>
                    <a
                      href={`mailto:${dentist.email}`}
                      className="flex-1 bg-orange-600 hover:bg-orange-700 text-white px-4 py-2 rounded-lg text-sm font-semibold text-center transition-colors duration-200"
                    >
                      <Mail className="h-4 w-4 inline mr-1" />
                      Email
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          {filteredDentists.length === 0 && (
            <div className="text-center py-12">
              <p className="text-amber-700 text-lg">No dentists found matching your search criteria.</p>
            </div>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-amber-900 via-amber-800 to-orange-900 text-amber-100 py-12">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center">
            <div className="flex justify-center items-center mb-4">
              <Stethoscope className="h-8 w-8 text-amber-200 mr-2" />
              <h3 className="text-2xl font-serif font-bold">Town X Dental Directory</h3>
            </div>
            <p className="text-amber-300 mb-6">
              Your trusted resource for finding quality dental care in Town X
            </p>
            <div className="border-t border-amber-700 pt-6">
              <p className="text-amber-400 text-sm">
                © 2025 Town X Dental Directory. All rights reserved.
              </p>
              <p className="text-amber-500 text-xs mt-2">
                For listing inquiries, please contact us at info@townxdental.com
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;