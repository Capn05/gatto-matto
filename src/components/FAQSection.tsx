import { Card, CardContent } from "@/components/ui/card";

export function FAQSection() {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-8 text-gray-900">
            Frequently asked questions
          </h2>
          
          <div className="space-y-4">
            <Card className="border border-gray-200">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Will my cat actually wear a hat?</h3>
                <p className="text-gray-600">Our hats are designed with feline psychology in mind! They&apos;re ultra-lightweight (under 0.5oz), made from breathable materials, and have an adjustable comfort band. Plus, we include training treats and a step-by-step introduction guide. 94% of cats adapt within the first week!</p>
              </CardContent>
            </Card>
            
            <Card className="border border-gray-200">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">How does the anti-shed technology work?</h3>
                <p className="text-gray-600">Our patented FurCatch™ lining uses micro-fibers that gently capture loose fur from your cat&apos;s head and neck area - the biggest shedding zones! The collected fur can be easily removed and composted. It&apos;s like a lint roller, but fashionable and hands-free!</p>
              </CardContent>
            </Card>
            
            <Card className="border border-gray-200">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">What sizes do you offer?</h3>
                <p className="text-gray-600">We offer 4 sizes: Kitten (under 1 year), Small Cat (2-8 lbs), Medium Cat (9-15 lbs), and Large Cat (16+ lbs). Each subscription includes a free sizing kit, and we&apos;ll exchange any hat that doesn&apos;t fit perfectly!</p>
              </CardContent>
            </Card>
            
            <Card className="border border-gray-200">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Can I cancel anytime?</h3>
                <p className="text-gray-600">Absolutely! No long-term commitments. Cancel, pause, or modify your subscription anytime through your account dashboard. We&apos;re confident your cat will love their new look, but we understand every feline has their own personality!</p>
              </CardContent>
            </Card>

            <Card className="border border-gray-200">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">When will the hats be delivered?</h3>
                <p className="text-gray-600">We&apos;re targeting February 2025 for single hat orders and March 2025 for subscription services. All backers will receive regular updates on our production progress and any potential delays will be communicated immediately.</p>
              </CardContent>
            </Card>

            <Card className="border border-gray-200">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">What if my cat doesn&apos;t like the hat?</h3>
                <p className="text-gray-600">We offer a 30-day happiness guarantee! If your cat isn&apos;t comfortable or you&apos;re not satisfied with the product, we&apos;ll provide a full refund or exchange. Your cat&apos;s comfort and your satisfaction are our top priorities.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
