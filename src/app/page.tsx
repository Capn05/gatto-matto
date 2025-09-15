import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Heart, Users, CheckCircle, Camera } from "lucide-react";
import { SubscriptionTiers } from "@/components/SubscriptionTiers";
import { SocialProofSection } from "@/components/SocialProofSection";
import { FAQSection } from "@/components/FAQSection";
import { FinalCTA } from "@/components/FinalCTA";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation Bar */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-8">
              <h1 className="text-2xl font-bold text-gray-900">GattoMatto</h1>
              <div className="hidden md:flex items-center gap-6 text-sm text-gray-600">
                <span>Discover</span>
                <span>Start a project</span>
                <span>About us</span>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Button variant="outline" size="sm">Log in</Button>
              <Button size="sm" className="bg-green-600 hover:bg-green-700">Back this project</Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-white">
        <div className="container mx-auto px-4 py-12">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Left Column - Project Info */}
            <div>
              {/* Hero Image Placeholder */}
              <div className="aspect-video bg-gray-100 rounded-lg mb-6 relative overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-purple-100 to-pink-100">
                  <div className="text-center">
                    <Camera className="w-16 h-16 mx-auto text-purple-400 mb-4" />
                    <p className="text-purple-600 font-medium">Main Hero Video</p>
                    <p className="text-sm text-purple-500 mt-1">[AI-Generated: Cat wearing stylish hat montage]</p>
                  </div>
                </div>
                <div className="absolute top-4 left-4 bg-black/70 text-white px-3 py-1 rounded text-sm">
                  ▶ 2:34
                </div>
              </div>
              
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 leading-tight">
                GattoMatto: Stylish Hats for Cats with Anti-Shed Technology
              </h1>
              
              <p className="text-xl text-gray-600 mb-6 leading-relaxed">
                The world&apos;s first subscription service for fashionable cat hats that solve shedding while making your feline Instagram-ready.
              </p>
              
              <div className="flex items-center gap-4 text-sm text-gray-500 mb-8">
                <span>By <strong className="text-gray-900">GattoMatto Team</strong></span>
                <span>•</span>
                <span>Pet Products</span>
                <span>•</span>
                <span>Los Angeles, CA</span>
              </div>
              
              {/* Additional Images */}
              <div className="grid grid-cols-3 gap-4 mb-8">
                <div className="aspect-square bg-gray-100 rounded-lg relative overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-blue-100 to-purple-100">
                    <div className="text-center">
                      <Camera className="w-8 h-8 mx-auto text-blue-400 mb-2" />
                      <p className="text-xs text-blue-600 font-medium">Product Shot</p>
                    </div>
                  </div>
                </div>
                <div className="aspect-square bg-gray-100 rounded-lg relative overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-green-100 to-teal-100">
                    <div className="text-center">
                      <Camera className="w-8 h-8 mx-auto text-green-400 mb-2" />
                      <p className="text-xs text-green-600 font-medium">In Use</p>
                    </div>
                  </div>
                </div>
                <div className="aspect-square bg-gray-100 rounded-lg relative overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-orange-100 to-red-100">
                    <div className="text-center">
                      <Camera className="w-8 h-8 mx-auto text-orange-400 mb-2" />
                      <p className="text-xs text-orange-600 font-medium">Lifestyle</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Right Column - Funding Info */}
            <div className="lg:sticky lg:top-24">
              <Card className="border-2">
                <CardContent className="p-6">
                  {/* Funding Progress */}
                  <div className="mb-6">
                    <div className="text-3xl font-bold text-gray-900 mb-1">$47,382</div>
                    <div className="text-gray-600 mb-4">pledged of $25,000 goal</div>
                    <div className="bg-gray-200 rounded-full h-2 mb-2">
                      <div className="bg-green-500 h-2 rounded-full" style={{ width: '89%' }}></div>
                    </div>
                    <div className="text-sm text-gray-500">189% funded</div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-6 mb-6">
                    <div>
                      <div className="text-2xl font-bold text-gray-900">2,847</div>
                      <div className="text-gray-600">backers</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-gray-900">18</div>
                      <div className="text-gray-600">days to go</div>
                    </div>
                  </div>
                  
                  <Button className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 mb-4">
                    Back this project
                  </Button>
                  
                  <div className="flex items-center gap-2 text-sm text-gray-500 mb-6">
                    <Heart className="w-4 h-4" />
                    <span>Remind me</span>
                    <span className="mx-2">•</span>
                    <Users className="w-4 h-4" />
                    <span>Share</span>
                  </div>
                  
                  <div className="text-sm text-gray-600">
                    <p className="mb-2"><strong>All or nothing.</strong> This project will only be funded if it reaches its goal by Thu, October 3 2024 11:59 PM PDT.</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="grid lg:grid-cols-3 gap-12">
              {/* Story Content */}
              <div className="lg:col-span-2">
                <div className="prose prose-lg max-w-none">
                  <h2 className="text-3xl font-bold text-gray-900 mb-6">About this project</h2>
                  
                  <h3 className="text-2xl font-semibold text-gray-900 mb-4">The Problem Every Cat Parent Faces</h3>
                  
                  {/* Problem Images */}
                  <div className="grid md:grid-cols-2 gap-6 my-8">
                    <div className="aspect-video bg-gray-100 rounded-lg relative overflow-hidden">
                      <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-red-100 to-pink-100">
                        <div className="text-center">
                          <Camera className="w-12 h-12 mx-auto text-red-400 mb-3" />
                          <p className="text-red-600 font-medium">The Shedding Problem</p>
                          <p className="text-xs text-red-500 mt-1">[AI-Generated: Fur-covered furniture]</p>
                        </div>
                      </div>
                    </div>
                    <div className="aspect-video bg-gray-100 rounded-lg relative overflow-hidden">
                      <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-orange-100 to-yellow-100">
                        <div className="text-center">
                          <Camera className="w-12 h-12 mx-auto text-orange-400 mb-3" />
                          <p className="text-orange-600 font-medium">Boring Cat Photos</p>
                          <p className="text-xs text-orange-500 mt-1">[AI-Generated: Basic cat selfies]</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <p className="text-gray-700 mb-6">
                    As devoted cat parents, we face three major challenges every single day:
                  </p>
                  
                  <ul className="space-y-4 mb-8">
                    <li className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-red-500 rounded-full mt-3 flex-shrink-0"></div>
                      <div>
                        <strong className="text-gray-900">No Style Options:</strong> Our precious felines have zero fashion choices while we&apos;re out here serving looks daily.
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-orange-500 rounded-full mt-3 flex-shrink-0"></div>
                      <div>
                        <strong className="text-gray-900">Repetitive Social Content:</strong> The same cat photos every day lead to dropping Instagram engagement.
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-yellow-500 rounded-full mt-3 flex-shrink-0"></div>
                      <div>
                        <strong className="text-gray-900">Endless Shedding:</strong> Our furniture, clothes, and sanity suffer from the constant fur storm.
                      </div>
                    </li>
                  </ul>
                  
                  <blockquote className="bg-gray-100 border-l-4 border-gray-400 p-6 my-8 italic">
                    &ldquo;I love my cat Whiskers to pieces, but I&apos;m running out of ways to make him Instagram-worthy. And don&apos;t get me started on the shedding!&rdquo;
                    <footer className="text-gray-600 mt-2 not-italic">— Sarah M., devoted cat mom of 3</footer>
                  </blockquote>
                  
                  <h3 className="text-2xl font-semibold text-gray-900 mb-4">The Eureka Moment</h3>
                  
                  <p className="text-gray-700 mb-6">
                    What if we could solve both problems at once? What if cats could be fashionable <em>and</em> practical?
                  </p>
                  
                  {/* Solution Image */}
                  <div className="aspect-video bg-gray-100 rounded-lg mb-8 relative overflow-hidden">
                    <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-purple-100 to-blue-100">
                      <div className="text-center">
                        <Camera className="w-16 h-16 mx-auto text-purple-400 mb-4" />
                        <p className="text-purple-600 font-medium text-lg">The GattoMatto Solution</p>
                        <p className="text-sm text-purple-500 mt-2">[AI-Generated: Stylish cat wearing designer hat with anti-shed technology demonstration]</p>
                      </div>
                    </div>
                  </div>
                  
                  <h3 className="text-2xl font-semibold text-gray-900 mb-4">Introducing GattoMatto</h3>
                  
                  <p className="text-gray-700 mb-6">
                    The world&apos;s first subscription service for stylish cat hats with revolutionary anti-shed technology. Think Dollar Shave Club, but for making your cat the most fashionable feline on the block while solving your shedding problems!
                  </p>
                  
                  <div className="grid md:grid-cols-2 gap-6 my-8">
                    <div className="flex items-start gap-4">
                      <CheckCircle className="w-6 h-6 text-green-500 mt-1 flex-shrink-0" />
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-2">Anti-Shed Technology</h4>
                        <p className="text-gray-600 text-sm">Our patented FurCatch™ fabric captures loose fur before it hits your furniture</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <CheckCircle className="w-6 h-6 text-purple-500 mt-1 flex-shrink-0" />
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-2">Instagram-Ready Styles</h4>
                        <p className="text-gray-600 text-sm">From seasonal themes to high-fashion designer collaborations</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <CheckCircle className="w-6 h-6 text-blue-500 mt-1 flex-shrink-0" />
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-2">Monthly Surprise</h4>
                        <p className="text-gray-600 text-sm">New stylish hat delivered to your door every month</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <CheckCircle className="w-6 h-6 text-pink-500 mt-1 flex-shrink-0" />
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-2">Cat-Approved Comfort</h4>
                        <p className="text-gray-600 text-sm">Ultra-lightweight, breathable, and designed for feline psychology</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Sidebar */}
              <div className="lg:col-span-1">
                <div className="sticky top-24 space-y-6">
                  {/* Team Image */}
                  <div className="aspect-square bg-gray-100 rounded-lg relative overflow-hidden">
                    <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-indigo-100 to-purple-100">
                      <div className="text-center">
                        <Camera className="w-12 h-12 mx-auto text-indigo-400 mb-3" />
                        <p className="text-indigo-600 font-medium">Meet the Team</p>
                        <p className="text-xs text-indigo-500 mt-1">[AI-Generated: Founders with cats]</p>
                      </div>
                    </div>
                  </div>
                  
                  {/* Location & Category */}
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-gray-900 mb-3">Project Details</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Location</span>
                        <span className="text-gray-900">Los Angeles, CA</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Category</span>
                        <span className="text-gray-900">Pet Products</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Duration</span>
                        <span className="text-gray-900">30 days</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>


      <SubscriptionTiers />
      <SocialProofSection />
      <FAQSection />
      <FinalCTA />

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4 text-center">
          <h3 className="text-2xl font-bold mb-4">GattoMatto</h3>
          <p className="text-gray-400 mb-4">Making every cat a fashion icon, one hat at a time.</p>
          <p className="text-sm text-gray-500">
            This is a student project for educational purposes. All AI-generated images will be clearly labeled.
          </p>
        </div>
      </footer>
    </div>
  );
}
