import AnimatedHero from '@/components/AnimatedHero';
import ScrollAnimatedTitle from '@/components/ScrollAnimatedTitle';
import ScrollAnimatedDescription from '@/components/ScrollAnimatedDescription';
import RoleCard from '@/components/RoleCard';

export default function Home() {
  return (
    <div className="bg-zinc-50 min-h-screen overflow-x-hidden w-full">
      <section id="hero" className="w-full max-w-7xl mx-auto px-4 sm:px-8 pt-8 sm:pt-16 pb-8 sm:pb-12">
        <div className="max-w-6xl">
          <div className="flex flex-col md:flex-row gap-4 sm:gap-6 mb-8 sm:mb-12">
            <p className="text-sm sm:text-base md:text-lg text-gray-600 leading-relaxed flex-1">
              We're building a small, curated network of designers and developers who want to work on real projects without committing to rigid roles or traditional agency structures. If you care about craft, clarity, and making things that hold up, this is a place to do that work alongside people who take it seriously.
            </p>
            <p className="text-sm sm:text-base md:text-lg text-gray-600 leading-relaxed flex-1 md:text-right">
              No busywork. No unpaid "experience." Just focused projects, clear direction, and space to do your best work. Superba Projects is for people who want better opportunities, stronger work, and a way to collaborate without the noise.
            </p>
          </div>
        </div>
      </section>
      
      <section id="open-roles" className="w-full max-w-7xl mx-auto px-4 sm:px-8 pt-8 sm:pt-40 pb-12 sm:pb-16">
        <div className="flex flex-col md:flex-row gap-4 sm:gap-12 items-start">
          <div className="w-full md:w-auto">
            <ScrollAnimatedTitle className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold text-black mb-3 sm:mb-4 md:whitespace-nowrap">
              Open Spots
            </ScrollAnimatedTitle>
          </div>
          
          <div className="flex-1 w-full md:flex md:justify-end">
            <div className="max-w-2xl w-full">
              <RoleCard
                title="Web Designer / UX-UI Designer (Figma)"
                slug="web-designer"
                type="PROJECT-BASED"
              />
              
              <RoleCard
                title="Web Developer (Frontend)"
                slug="web-developer"
                type="PROJECT-BASED"
              />
              
              <RoleCard
                title="Sales"
                slug="sales"
                type="PROJECT-BASED"
              />
            </div>
          </div>
        </div>
      </section>

      <section id="about-superba" className="hidden md:block w-full max-w-7xl mx-auto px-4 sm:px-8 pt-20 sm:pt-40 pb-12 sm:pb-16">
        <div className="flex flex-col md:flex-row gap-8 sm:gap-12 items-start">
          <div className="max-w-xs w-full">
            <ScrollAnimatedTitle className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold text-black mb-6 sm:mb-4">
              About Superba
            </ScrollAnimatedTitle>
          </div>
          
          <div className="flex-1 max-w-4xl w-full">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-6">
                <p className="text-base text-gray-600 leading-relaxed">
                  Superba Projects began from noticing how fragmented creative work has become. Designers and developers are often expected to build alone, maintain a single personal portfolio, and compete for attention in increasingly crowded spaces. At the same time, clients and studios are overwhelmed by choice but still struggle to find teams that feel cohesive, reliable, and aligned in taste. The system rewards visibility over collaboration, even though most strong work is rarely made in isolation.
                </p>
                
                <p className="text-base text-gray-600 leading-relaxed">
                  Superba Projects exists to sit in that middle space. It's a project-based creative network where designers and developers collaborate intentionally, without rigid hierarchy or long-term obligation. Teams form around specific work, roles are defined by the project, and participation is always opt-in. The goal is simple: reduce isolation, increase access to meaningful work, and create better outcomes by working together rather than alone.
                </p>
              </div>
              
              <div>
                <p className="text-base text-gray-600 leading-relaxed">
                  We saw that a single portfolio, no matter how strong, tends to reach fewer opportunities than a shared body of work. Individual freelancers are limited by their own output and network, while collectives naturally carry more weight, context, and credibility. When work is presented together, patterns emerge, standards become clearer, and trust builds faster. A collective portfolio doesn't just show what one person can do — it shows how people work together.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
