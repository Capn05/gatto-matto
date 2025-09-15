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
              {[
                { title: "Prototype Testing", color: "blue", desc: "Early hat prototypes being tested" },
                { title: "Anti-Shed Demo", color: "green", desc: "FurCatch™ technology in action" },
                { title: "Happy Customers", color: "purple", desc: "Beta testers and their cats" },
                { title: "Design Process", color: "orange", desc: "Behind the scenes creation" },
                { title: "Size Testing", color: "pink", desc: "Fitting different cat breeds" },
                { title: "Social Media", color: "indigo", desc: "Cats wearing GattoMatto hats" }
              ].map((item, idx) => (
                <div key={idx} className="aspect-square bg-gray-100 rounded-lg relative overflow-hidden">
                  <div className={`absolute inset-0 flex items-center justify-center bg-gradient-to-br from-${item.color}-100 to-${item.color}-200`}>
                    <div className="text-center p-4">
                      <Camera className={`w-12 h-12 mx-auto text-${item.color}-400 mb-3`} />
                      <p className={`text-${item.color}-600 font-medium mb-1`}>{item.title}</p>
                      <p className={`text-xs text-${item.color}-500`}>[AI-Generated: {item.desc}]</p>
                    </div>
                  </div>
                </div>
              ))}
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
                        "My cat Duchess has never looked more fabulous! As a 67-year-old cat mom, I was skeptical, but the anti-shed technology actually works - my couch is finally fur-free!"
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
                        "My Instagram engagement has tripled since Mr. Whiskers started wearing GattoMatto hats. He's basically an influencer now! My 2.1M followers can't get enough. 🐱✨"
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
                        "Finally! A solution that makes both me and my wife happy. Mittens looks adorable and our furniture stays clean. The team's attention to feline comfort really shows."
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
