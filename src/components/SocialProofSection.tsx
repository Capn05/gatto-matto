import { Card, CardContent } from "@/components/ui/card";
import { Star, Camera } from "lucide-react";

export function SocialProofSection() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-8 text-gray-900">Updates</h2>
          
          {/* Project Gallery */}
          <div className="mb-12">
            <h3 className="text-xl font-semibold mb-6 text-gray-900">Project Gallery</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              <div className="aspect-square bg-gray-100 rounded-lg relative overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-blue-100 to-blue-200">
                  <div className="text-center p-4">
                    <Camera className="w-12 h-12 mx-auto text-blue-400 mb-3" />
                    <p className="text-blue-600 font-medium mb-1">Prototype Testing</p>
                    <p className="text-xs text-blue-500">[AI-Generated: Early hat prototypes being tested]</p>
                  </div>
                </div>
              </div>
              <div className="aspect-square bg-gray-100 rounded-lg relative overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-green-100 to-green-200">
                  <div className="text-center p-4">
                    <Camera className="w-12 h-12 mx-auto text-green-400 mb-3" />
                    <p className="text-green-600 font-medium mb-1">Anti-Shed Demo</p>
                    <p className="text-xs text-green-500">[AI-Generated: FurCatch™ technology in action]</p>
                  </div>
                </div>
              </div>
              <div className="aspect-square bg-gray-100 rounded-lg relative overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-purple-100 to-purple-200">
                  <div className="text-center p-4">
                    <Camera className="w-12 h-12 mx-auto text-purple-400 mb-3" />
                    <p className="text-purple-600 font-medium mb-1">Happy Customers</p>
                    <p className="text-xs text-purple-500">[AI-Generated: Beta testers and their cats]</p>
                  </div>
                </div>
              </div>
              <div className="aspect-square bg-gray-100 rounded-lg relative overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-orange-100 to-orange-200">
                  <div className="text-center p-4">
                    <Camera className="w-12 h-12 mx-auto text-orange-400 mb-3" />
                    <p className="text-orange-600 font-medium mb-1">Design Process</p>
                    <p className="text-xs text-orange-500">[AI-Generated: Behind the scenes creation]</p>
                  </div>
                </div>
              </div>
              <div className="aspect-square bg-gray-100 rounded-lg relative overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-pink-100 to-pink-200">
                  <div className="text-center p-4">
                    <Camera className="w-12 h-12 mx-auto text-pink-400 mb-3" />
                    <p className="text-pink-600 font-medium mb-1">Size Testing</p>
                    <p className="text-xs text-pink-500">[AI-Generated: Fitting different cat breeds]</p>
                  </div>
                </div>
              </div>
              <div className="aspect-square bg-gray-100 rounded-lg relative overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-indigo-100 to-indigo-200">
                  <div className="text-center p-4">
                    <Camera className="w-12 h-12 mx-auto text-indigo-400 mb-3" />
                    <p className="text-indigo-600 font-medium mb-1">Social Media</p>
                    <p className="text-xs text-indigo-500">[AI-Generated: Cats wearing GattoMatto hats]</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* Comments Section */}
          <div className="mb-12">
            <h3 className="text-xl font-semibold mb-6 text-gray-900">Comments from backers</h3>
            <div className="space-y-6">
              <Card className="bg-white">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-purple-200 rounded-full flex-shrink-0"></div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="font-semibold text-gray-900">Margaret K.</span>
                        <span className="text-sm text-gray-500">• Backer</span>
                        <div className="flex items-center gap-1">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                          ))}
                        </div>
                      </div>
                      <p className="text-gray-700 mb-2">
                        &ldquo;My cat Duchess has never looked more fabulous! As a 67-year-old cat mom, I was skeptical, but the anti-shed technology actually works - my couch is finally fur-free!&rdquo;
                      </p>
                      <div className="text-sm text-gray-500">2 days ago</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card className="bg-white">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-pink-200 rounded-full flex-shrink-0"></div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="font-semibold text-gray-900">Jessica M.</span>
                        <span className="text-sm text-gray-500">• Backer</span>
                        <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">Verified Influencer</span>
                        <div className="flex items-center gap-1">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                          ))}
                        </div>
                      </div>
                      <p className="text-gray-700 mb-2">
                        &ldquo;My Instagram engagement has tripled since Mr. Whiskers started wearing GattoMatto hats. He&apos;s basically an influencer now! My 2.1M followers can&apos;t get enough. 🐱✨&rdquo;
                      </p>
                      <div className="text-sm text-gray-500">5 days ago</div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-green-200 rounded-full flex-shrink-0"></div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="font-semibold text-gray-900">Robert Chen</span>
                        <span className="text-sm text-gray-500">• Backer</span>
                        <div className="flex items-center gap-1">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                          ))}
                        </div>
                      </div>
                      <p className="text-gray-700 mb-2">
                        &ldquo;Finally! A solution that makes both me and my wife happy. Mittens looks adorable and our furniture stays clean. The team&apos;s attention to feline comfort really shows.&rdquo;
                      </p>
                      <div className="text-sm text-gray-500">1 week ago</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
