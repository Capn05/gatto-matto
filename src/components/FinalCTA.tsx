import { Button } from "@/components/ui/button";
import { Heart, Clock, Users } from "lucide-react";

export function FinalCTA() {
  return (
    <section className="py-16 bg-green-50 border-t border-green-200">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-white rounded-lg p-8 shadow-sm border border-green-200">
            <h2 className="text-3xl font-bold mb-4 text-gray-900">
              Help bring GattoMatto to life
            </h2>
            <p className="text-lg mb-6 text-gray-600">
              Join 2,847 cat parents who are already backing this project. Together, we can revolutionize feline fashion while solving the shedding problem.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-6">
              <Button size="lg" className="bg-green-600 hover:bg-green-700 text-white font-semibold px-8 py-3">
                <Heart className="w-5 h-5 mr-2" />
                Back this project
              </Button>
              <Button size="lg" variant="outline" className="border-gray-300 text-gray-700 hover:bg-gray-50">
                <Users className="w-5 h-5 mr-2" />
                Share with friends
              </Button>
            </div>
            
            <div className="flex items-center justify-center gap-4 text-sm text-gray-500">
              <Clock className="w-4 h-4" />
              <span>18 days left to back this project</span>
            </div>
            
            <div className="mt-6 pt-6 border-t border-gray-200">
              <div className="flex items-center justify-center gap-8 text-sm text-gray-500">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span>189% funded</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <span>2,847 backers</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                  <span>$47,382 raised</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
