import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Heart, Star, DollarSign, CheckCircle } from "lucide-react";

export function SubscriptionTiers() {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">
            Support this project
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Choose a reward tier to help bring GattoMatto to life. All rewards include free shipping and our signature anti-shed technology.
          </p>
          
          <div className="space-y-6">
            {/* Regular Subscription */}
            <Card className="border border-gray-200 hover:border-green-400 transition-colors">
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-2xl font-bold text-gray-900">Pledge $15 or more</span>
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">Casual Cat Subscription</h3>
                    <p className="text-gray-600 mb-4">Perfect for everyday feline fashion enthusiasts</p>
                    
                    <div className="space-y-2 text-sm text-gray-700 mb-6">
                      <div className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-green-500" />
                        <span>1 stylish hat delivered monthly</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-green-500" />
                        <span>Anti-shed FurCatch™ technology</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-green-500" />
                        <span>Seasonal themes and collections</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-green-500" />
                        <span>Pet photography tips & tricks guide</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-green-500" />
                        <span>Free worldwide shipping</span>
                      </div>
                    </div>
                    
                    <div className="text-sm text-gray-500 mb-4">
                      <strong>Estimated delivery:</strong> March 2025
                    </div>
                    
                    <div className="text-sm text-gray-500">
                      <strong>347 backers</strong> • Limited quantity
                    </div>
                  </div>
                  
                  <div className="ml-6 flex-shrink-0">
                    <Button className="bg-green-600 hover:bg-green-700 text-white px-6 py-2">
                      Select this reward
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Designer Subscription */}
            <Card className="border border-orange-300 bg-orange-50/30 relative">
              <div className="absolute top-4 right-4 bg-orange-500 text-white px-3 py-1 text-xs font-semibold rounded-full">
                POPULAR
              </div>
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-2xl font-bold text-gray-900">Pledge $300 or more</span>
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">Influencer Feline Package</h3>
                    <p className="text-gray-600 mb-4">For cats destined for social media stardom</p>
                    
                    <div className="space-y-2 text-sm text-gray-700 mb-6">
                      <div className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-green-500" />
                        <span>3 designer hats delivered monthly</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-green-500" />
                        <span>Exclusive designer collaborations</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-green-500" />
                        <span>Premium anti-shed technology</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-green-500" />
                        <span>Personal styling consultation</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-green-500" />
                        <span>Professional photo session guide</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-green-500" />
                        <span>Early access to new collections</span>
                      </div>
                    </div>
                    
                    <div className="text-sm text-gray-500 mb-4">
                      <strong>Estimated delivery:</strong> March 2025
                    </div>
                    
                    <div className="text-sm text-gray-500">
                      <strong>89 backers</strong> • Limited to 100 total
                    </div>
                  </div>
                  
                  <div className="ml-6 flex-shrink-0">
                    <Button className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2">
                      Select this reward
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* À la carte */}
            <Card className="border border-gray-200 hover:border-green-400 transition-colors">
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-2xl font-bold text-gray-900">Pledge $25 or more</span>
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">Single Hat Purchase</h3>
                    <p className="text-gray-600 mb-4">Perfect for trying GattoMatto or special occasions</p>
                    
                    <div className="space-y-2 text-sm text-gray-700 mb-6">
                      <div className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-green-500" />
                        <span>Choose from available styles</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-green-500" />
                        <span>No monthly commitment</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-green-500" />
                        <span>Anti-shed FurCatch™ technology</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-green-500" />
                        <span>Free shipping included</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-green-500" />
                        <span>Available in all cat sizes</span>
                      </div>
                    </div>
                    
                    <div className="text-sm text-gray-500 mb-4">
                      <strong>Estimated delivery:</strong> February 2025
                    </div>
                    
                    <div className="text-sm text-gray-500">
                      <strong>1,247 backers</strong> • Unlimited
                    </div>
                  </div>
                  
                  <div className="ml-6 flex-shrink-0">
                    <Button className="bg-green-600 hover:bg-green-700 text-white px-6 py-2">
                      Select this reward
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
