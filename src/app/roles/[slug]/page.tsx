import Link from 'next/link';
import { notFound } from 'next/navigation';
import TypeformEmbed from '@/components/TypeformEmbed';

interface RoleData {
  title: string;
  whatYoullDo: string[];
  whatWereLookingFor: string[];
  niceToHave?: string[];
  aiAssisted?: string[];
  tools?: string[];
}

const roles: Record<string, RoleData> = {
  'web-designer': {
    title: 'Web Designer / UX-UI Designer (Figma)',
    whatYoullDo: [
      "Design high-quality websites and interfaces in Figma",
      "Translate brand, content, and strategy into clean UI systems",
      "Create layouts, components, and interaction ideas that developers can ship",
      "Collaborate async with developers and a creative director",
      "Iterate quickly based on feedback and real constraints"
    ],
    whatWereLookingFor: [
      "Strong visual taste and attention to detail",
      "Comfort designing full websites, not just single screens",
      "Solid understanding of UX fundamentals (layout, hierarchy, usability)",
      "Experience working in Figma",
      "Ability to explain design decisions clearly"
    ],
    niceToHave: [
      "Experience designing for real clients",
      "Basic understanding of HTML/CSS or how designs translate to code",
      "Motion or interaction design experience"
    ]
  },
  'web-developer': {
    title: 'Web Developer (Frontend)',
    whatYoullDo: [
      "Build modern, responsive websites from Figma designs",
      "Write clean, maintainable frontend code",
      "Implement animations, interactions, and responsive behavior",
      "Collaborate closely with designers to ensure quality execution"
    ],
    tools: [
      "HTML",
      "CSS",
      "JavaScript",
      "React (or similar frameworks)"
    ],
    whatWereLookingFor: [
      "Strong fundamentals in HTML, CSS, and JavaScript",
      "Experience building sites or apps with React",
      "Comfort turning designs into production-ready interfaces",
      "Attention to performance, responsiveness, and detail"
    ],
    aiAssisted: [
      "You should be comfortable using AI tools to speed up development",
      "This includes debugging, refactoring, scaffolding, and repetitive tasks",
      "Using AI to work faster and smarter is encouraged"
    ]
  },
  'sales': {
    title: 'Sales',
    whatYoullDo: [
      "Identify and qualify potential clients",
      "Build relationships with prospects and clients",
      "Present project proposals and close deals",
      "Collaborate with the team to understand project capabilities"
    ],
    whatWereLookingFor: [
      "Strong communication and interpersonal skills",
      "Experience in B2B sales or business development",
      "Ability to understand client needs and match them with solutions",
      "Comfortable with consultative selling approach"
    ],
    niceToHave: [
      "Experience in creative or digital agency sales",
      "Understanding of design and development processes",
      "Existing network in relevant industries"
    ]
  }
};

export default async function RoleDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const role = roles[slug];

  if (!role) {
    notFound();
  }

  return (
    <div className="bg-zinc-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 pt-8 sm:pt-16 pb-16 sm:pb-24">
        <Link
          href="/#open-roles"
          className="inline-flex items-center text-xs sm:text-sm text-gray-600 hover:text-black mb-6 sm:mb-8 transition-colors"
        >
          ← Back to Open Roles
        </Link>

        <div className="w-full">
          {/* Text Content - Full Width */}
          <div className="w-full mb-8 sm:mb-12">
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-black mb-6 sm:mb-8">
              {role.title}
            </h1>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 auto-rows-min">
              <div>
                <h2 className="text-xs sm:text-sm font-semibold text-gray-900 mb-3 sm:mb-4 uppercase tracking-wide">
                  What you'll do
                </h2>
                <div className="space-y-3 sm:space-y-4">
                  {role.whatYoullDo.map((item, index) => (
                    <p key={index} className="text-sm sm:text-base text-gray-600 leading-relaxed">
                      {item}
                    </p>
                  ))}
                </div>
              </div>

              {role.tools && (
                <div className="mb-2">
                  <h2 className="text-xs sm:text-sm font-semibold text-gray-900 mb-3 sm:mb-4 uppercase tracking-wide">
                    Work primarily with
                  </h2>
                  <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                    {role.tools.join(', ')}
                  </p>
                </div>
              )}

              <div>
                <h2 className="text-xs sm:text-sm font-semibold text-gray-900 mb-3 sm:mb-4 uppercase tracking-wide">
                  What we're looking for
                </h2>
                <div className="space-y-3 sm:space-y-4">
                  {role.whatWereLookingFor.map((item, index) => (
                    <p key={index} className="text-sm sm:text-base text-gray-600 leading-relaxed">
                      {item}
                    </p>
                  ))}
                </div>
              </div>

              {role.niceToHave && (
                <div className="space-y-6 sm:space-y-8">
                  <div>
                    <h2 className="text-xs sm:text-sm font-semibold text-gray-900 mb-3 sm:mb-4 uppercase tracking-wide">
                      Nice to have
                    </h2>
                    <div className="space-y-3 sm:space-y-4">
                      {role.niceToHave.map((item, index) => (
                        <p key={index} className="text-sm sm:text-base text-gray-600 leading-relaxed">
                          {item}
                        </p>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h2 className="text-xs sm:text-sm font-semibold text-gray-900 mb-3 sm:mb-4 uppercase tracking-wide">
                      Compensation
                    </h2>
                    <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                      Paid per project (rates discussed before work begins)
                    </p>
                  </div>
                </div>
              )}

              {!role.niceToHave && (
                <div>
                  <h2 className="text-xs sm:text-sm font-semibold text-gray-900 mb-3 sm:mb-4 uppercase tracking-wide">
                    Compensation
                  </h2>
                  <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                    Paid per project (rates discussed before work begins)
                  </p>
                </div>
              )}

              {role.aiAssisted && (
                <div className="-mt-2">
                  <h2 className="text-xs sm:text-sm font-semibold text-gray-900 mb-3 sm:mb-4 uppercase tracking-wide">
                    AI-assisted workflows
                  </h2>
                  <p className="text-sm sm:text-base text-gray-600 mb-3 sm:mb-4 leading-relaxed">
                    You don't need to be an AI expert, but:
                  </p>
                  <div className="space-y-3 sm:space-y-4">
                    {role.aiAssisted.map((item, index) => (
                      <p key={index} className="text-sm sm:text-base text-gray-600 leading-relaxed">
                        {item}
                      </p>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Join Here Header */}
          <div className="w-full mb-6 sm:mb-8">
            <div className="flex items-center gap-2">
              <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold text-black">
                Join here
              </h2>
              <span className="text-xl sm:text-2xl md:text-3xl text-black">↓</span>
            </div>
          </div>

          {/* Form - Full Width Below */}
          <div className="w-full">
            <TypeformEmbed key={slug} />
          </div>
        </div>
      </div>
    </div>
  );
}

