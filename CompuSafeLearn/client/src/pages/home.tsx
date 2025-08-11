import { Link } from "wouter";
import { Shield, Lock, Key, ArrowRight, BookOpen, Target, Zap, Users, CheckCircle, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import ProgressTracker from "@/components/labs/progress-tracker";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-purple-900">
      <main id="main-content" className="max-w-7xl mx-auto container-padding section-spacing">
        {/* Hero Section */}
        <section className="mb-16 lg:mb-20" aria-labelledby="hero-heading">
          <div className="relative">
            {/* Background graphics */}
            <div className="absolute inset-0 overflow-hidden rounded-3xl">
              <div className="absolute top-10 left-10 w-20 h-20 bg-edu-blue/10 rounded-full animate-pulse"></div>
              <div className="absolute bottom-10 right-10 w-32 h-32 bg-edu-purple/10 rounded-full animate-pulse delay-1000"></div>
              <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-edu-green/10 rounded-full animate-pulse delay-500"></div>
            </div>
            
            
          </div>

          <ProgressTracker />
        </section>

        {/* Lab Cards */}
        <section id="labs-section" className="mb-16 lg:mb-20" aria-labelledby="labs-heading">
          <h2 id="labs-heading" className="heading-compact-lg text-center text-gray-900 dark:text-white mb-3 tracking-heading">
            Interactive Learning Labs
          </h2>
          <p className="text-compact text-gray-600 dark:text-gray-300 text-center mb-8 max-w-2xl mx-auto font-reading leading-reading">
            Choose your path and start learning encryption through hands-on practice. Each lab includes theory, demonstrations, and knowledge checks.
          </p>
          
          <div className="lab-grid">
            {/* Symmetric Encryption Lab */}
            <div className="group card-hover bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden border border-gray-200 dark:border-gray-700">
              <div className="bg-gradient-to-br from-edu-green via-green-500 to-green-600 card-compact-sm relative overflow-hidden">
                <div className="absolute top-0 right-0 w-16 h-16 bg-white/10 rounded-full -translate-y-4 translate-x-4"></div>
                <div className="absolute bottom-0 left-0 w-12 h-12 bg-white/5 rounded-full -translate-x-2 translate-y-2"></div>
                
                <div className="relative z-10 flex items-center text-white mb-3">
                  <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center mr-3">
                    <Lock size={20} />
                  </div>
                  <div>
                    <h3 className="heading-compact-lg font-bold tracking-heading">Lab 1: Symmetric Encryption</h3>
                    <Badge className="bg-white/20 text-white border-white/30 mt-1 text-compact-xs">
                      <Zap className="w-2 h-2 mr-1" />
                      Single-Key Cryptography
                    </Badge>
                  </div>
                </div>
                <p className="text-compact text-green-100 font-reading leading-reading">
                  Learn single-key encryption with AES, DES, 3DES, and Blowfish algorithms
                </p>
              </div>
              
              <div className="card-compact">
                <div className="mb-4">
                  <h4 className="heading-compact text-gray-900 dark:text-white mb-3">What you'll master:</h4>
                  <ul className="space-compact-sm text-compact-xs text-gray-600 dark:text-gray-300">
                    {[
                      "How symmetric encryption works with one shared key",
                      "Interactive encryption and decryption simulations", 
                      "Algorithm comparison: AES, DES, 3DES, Blowfish",
                      "Key sharing challenges and security solutions"
                    ].map((item, index) => (
                      <li key={index} className="flex items-start">
                        <CheckCircle className="w-3 h-3 text-edu-green mr-2 mt-1 flex-shrink-0" />
                        <span className="font-reading">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <Link href="/symmetric" data-testid="link-symmetric-lab">
                  <Button size="sm" className="w-full bg-edu-green hover:bg-green-600 text-white font-medium interactive">
                    <BookOpen className="mr-2" size={14} />
                    Start Symmetric Lab
                    <ArrowRight className="ml-2" size={14} />
                  </Button>
                </Link>
              </div>
            </div>

            {/* Asymmetric Encryption Lab */}
            <div className="group card-hover bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden border border-gray-200 dark:border-gray-700">
              <div className="bg-gradient-to-br from-edu-purple via-purple-500 to-purple-700 card-compact-sm relative overflow-hidden">
                <div className="absolute top-0 right-0 w-16 h-16 bg-white/10 rounded-full -translate-y-4 translate-x-4"></div>
                <div className="absolute bottom-0 left-0 w-12 h-12 bg-white/5 rounded-full -translate-x-2 translate-y-2"></div>
                
                <div className="relative z-10 flex items-center text-white mb-3">
                  <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center mr-3">
                    <Key size={20} />
                  </div>
                  <div>
                    <h3 className="heading-compact-lg font-bold tracking-heading">Lab 2: Asymmetric Encryption</h3>
                    <Badge className="bg-white/20 text-white border-white/30 mt-1 text-compact-xs">
                      <Users className="w-2 h-2 mr-1" />
                      Public-Private Keys
                    </Badge>
                  </div>
                </div>
                <p className="text-compact text-purple-100 font-reading leading-reading">
                  Discover public-private key cryptography with RSA, Diffie-Hellman, and ECC
                </p>
              </div>
              
              <div className="card-compact">
                <div className="mb-4">
                  <h4 className="heading-compact text-gray-900 dark:text-white mb-3">What you'll master:</h4>
                  <ul className="space-compact-sm text-compact-xs text-gray-600 dark:text-gray-300">
                    {[
                      "Public and private key relationships",
                      "Key pair generation and secure management",
                      "RSA, Diffie-Hellman, and ECC algorithms",
                      "Real-world applications in HTTPS and digital signatures"
                    ].map((item, index) => (
                      <li key={index} className="flex items-start">
                        <CheckCircle className="w-3 h-3 text-edu-purple mr-2 mt-1 flex-shrink-0" />
                        <span className="font-reading">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <Link href="/asymmetric" data-testid="link-asymmetric-lab">
                  <Button size="sm" className="w-full bg-edu-purple hover:bg-purple-600 text-white font-medium interactive">
                    <Key className="mr-2" size={18} />
                    Start Asymmetric Lab
                    <ArrowRight className="ml-2" size={18} />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="mb-16 lg:mb-20" aria-labelledby="features-heading">
          <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-xl p-8 lg:p-12 border border-gray-200 dark:border-gray-700">
            <h2 id="features-heading" className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white text-center mb-4 tracking-heading">
              Why Choose CompuSafe?
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 text-center mb-12 max-w-3xl mx-auto font-reading leading-reading">
              Experience the most comprehensive interactive cybersecurity education platform
            </p>
            
            <div className="feature-grid">
              <div className="text-center group">
                <div className="w-20 h-20 bg-gradient-to-br from-edu-blue to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Shield className="text-white" size={32} />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3 tracking-heading">Interactive Learning</h3>
                <p className="text-gray-600 dark:text-gray-300 font-reading leading-reading">
                  Hands-on simulations that let you encrypt and decrypt real messages with various algorithms
                </p>
              </div>
              
              <div className="text-center group">
                <div className="w-20 h-20 bg-gradient-to-br from-edu-green to-green-600 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Lock className="text-white" size={32} />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3 tracking-heading">Step-by-Step Process</h3>
                <p className="text-gray-600 dark:text-gray-300 font-reading leading-reading">
                  Visual demonstrations of encryption processes with detailed explanations at each step
                </p>
              </div>
              
              <div className="text-center group">
                <div className="w-20 h-20 bg-gradient-to-br from-edu-purple to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Key className="text-white" size={32} />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3 tracking-heading">Progress Tracking</h3>
                <p className="text-gray-600 dark:text-gray-300 font-reading leading-reading">
                  Monitor your learning journey with completion tracking and knowledge assessments
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="mb-16" aria-labelledby="cta-heading">
          <div className="bg-gradient-to-br from-edu-blue via-blue-600 to-edu-purple rounded-3xl p-8 lg:p-12 text-center text-white relative overflow-hidden shadow-2xl">
            <div className="absolute inset-0 bg-black/10"></div>
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -translate-y-16 translate-x-16"></div>
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/5 rounded-full -translate-x-12 translate-y-12"></div>
            
            <div className="relative z-10">
              <h2 id="cta-heading" className="text-3xl md:text-4xl font-bold mb-6 tracking-heading">
                Ready to Master Cybersecurity?
              </h2>
              <p className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto font-reading leading-reading">
                Start with our interactive symmetric encryption lab and build your understanding 
                of cryptographic fundamentals through practical experience.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/symmetric" data-testid="link-get-started">
                  <Button size="lg" className="bg-white text-edu-blue hover:bg-gray-100 font-medium px-8 py-4 interactive">
                    <BookOpen className="mr-2" size={20} />
                    Get Started Now
                    <ArrowRight className="ml-2" size={20} />
                  </Button>
                </Link>
                <Link href="/asymmetric" data-testid="link-advanced-lab">
                  <Button variant="outline" size="lg" className="border-white/30 text-white hover:bg-white/10 font-medium px-8 py-4 interactive">
                    <Key className="mr-2" size={20} />
                    Advanced Lab
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
