import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { ArrowRight, BookOpen, GraduationCap, PenLine, Sparkles, Trophy, MessageCircle, Briefcase, ShoppingBag, FileText, ShieldCheck, Newspaper, Compass, Code, Users, Library, Building2, Workflow, Terminal, TrendingUp, Smartphone, Award, ChartNoAxesCombined, Presentation } from "lucide-react";
import { FREE_SIGNUP_HREF } from "@/lib/payments/marketingPricing";
import { LEARNING_WORLDS } from "@/lib/gigalearn/learningWorlds";

const primary = [
  { name: "Exams Practice", description: "Prepare with original practice questions, timed revision and answer explanations.", href: "/gigalearn/exam/", action: "Start exam practice", icon: BookOpen, tone: "bg-blue-100 text-blue-900", links: [["BECE", "/gigalearn/exam/bece/"], ["WASSCE", "/gigalearn/exam/wassce/"], ["Teacher Promotion", "/gigalearn/exam/promotion/"]] },
  { name: "GigaLearn Academy Workspace", description: "Build practical AI, web, PWA and digital skills at your own pace.", href: "/gigalearn/academy/workspace/", action: "Open Academy workspace", icon: GraduationCap, tone: "bg-violet-100 text-violet-900", links: [["Academy overview", "/gigalearn/academy/"], ["Explore courses", "/gigalearn/academy/courses/"], ["Workspace progress (this browser)", "/gigalearn/academy/workspace/#progress"], ["Account courses", "/gigalearn/academy/my/"], ["Technology Hub", "/gigalearn/academy/tech/"], ["Workspace certificates (this browser)", "/gigalearn/academy/workspace/#certificates"], ["Account certificates", "/gigalearn/academy/certificates/"]] },
  { name: "GigaLearn Creative (Academy)", description: "Plan academic writing, research, essays, lesson materials and original educational content.", href: "/gigalearn/creators/", action: "Explore academic writing", icon: PenLine, tone: "bg-emerald-100 text-emerald-900", links: [["Open writing tools", "/gigalearn/?tab=create"], ["Document Studio", "/documents/"]] },
  { name: "GigaLearn Learn & Discovery", description: "Explore interactive learning worlds, lessons, teaching resources and revision by level.", href: "/gigalearn/learn/", action: "Explore learning", icon: Compass, tone: "bg-amber-100 text-amber-900", links: [["Learning materials", "/gigalearn/resources/"], ["AI Tutor", "/gigalearn/?tab=tutor"], ["Teacher Workspace", "/gigalearn/?tab=teacher"]] },
  { name: "GigaSocial Awards", description: "Discover creators, explore award opportunities and read current season rules.", href: "/gigasocial/awards/", action: "Explore Awards", icon: Trophy, tone: "bg-rose-100 text-rose-900", links: [["GigaSocial", "/gigasocial/"], ["Creator earnings", "/gigasocial/earnings/"]] },
] as const;

const tools = [
  { name: "AI Chat", description: "Ask, learn and solve everyday problems.", href: "/chat/", icon: MessageCircle },
  { name: "Creator Studio", description: "Create images, social posts and original content.", href: "/creator-studio/", icon: Sparkles },
  { name: "Document Studio", description: "Draft and edit documents, CVs and reports.", href: "/documents/", icon: FileText },
  { name: "Business Tools", description: "Explore planning and productivity tools.", href: "/business/", icon: Briefcase },
  { name: "Marketplace", description: "Browse products and learning resources.", href: "/marketplace/", icon: ShoppingBag },
  { name: "News & Blog", description: "Read articles, tips and technology news.", href: "/blog/", icon: Newspaper },
  { name: "Free Study Guides", description: "Explore worked examples and revision tips.", href: "/study-guides/", icon: BookOpen },
] as const;

const extraGroups = [
  { id: "education", title: "More learning and teaching", tone: "bg-blue-50 text-blue-950", items: [
    { name: "GigaLearn study hub", href: "/gigalearn/", icon: BookOpen },
    { name: "Teacher Workspace", href: "/gigalearn/?tab=teacher", icon: Presentation },
    { name: "University & Research", href: "/gigalearn/creators/", icon: GraduationCap },
    { name: "Technology Learning Hub", href: "/gigalearn/academy/tech/", icon: Code },
    { name: "Parent learning activities", href: "/gigalearn/?tab=parent", icon: Users },
    { name: "Learner insights", href: "/gigalearn/?tab=insight", icon: ChartNoAxesCombined },
    { name: "Certificate verification", href: "/gigalearn/academy/verify/", icon: Award },
  ] },
  { id: "opportunities", title: "Discover and connect", tone: "bg-violet-50 text-violet-950", items: [
    { name: "Prompt Library", href: "/prompts/", icon: Library },
    { name: "Trending", href: "/trending/", icon: TrendingUp },
    { name: "Discover tools and communities", href: "/discover/", icon: Compass },
    { name: "GigaSocial community", href: "/gigasocial/", icon: Users },
    { name: "Creator monetisation", href: "/gigasocial/earnings/", icon: Trophy },
  ] },
  { id: "professional", title: "For teams and professionals", tone: "bg-emerald-50 text-emerald-950", items: [
    { name: "Enterprise & Education", href: "/enterprise/", icon: Building2 },
    { name: "Automation & Agents", href: "/automation/", icon: Workflow },
    { name: "Developer API", href: "/developers/", icon: Terminal },
    { name: "Install Giga3 AI", href: "/install/", icon: Smartphone },
  ] },
] as const;

const focus = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700";
const darkFocus = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white";

// The discover-stable shell intentionally disables bg-gradient-to-* utilities.
// Use static CSS backgrounds here: no image requests, motion or layout changes.
const heroBackground = "radial-gradient(ellipse 95% 55% at 110% -8%, #12588b 0%, #12588b 44%, transparent 44.5%), radial-gradient(ellipse 90% 50% at 112% 110%, #075985 0%, #075985 48%, transparent 48.5%), linear-gradient(135deg, #24135e 0%, #173b79 58%, #075985 100%)";
const signupBackground = "linear-gradient(110deg, #5eead4 0%, #38bdf8 100%)";
const returnBackground = "linear-gradient(135deg, #24135e 0%, #173b79 60%, #075985 100%)";

export function Hero() {
  return (
    <section className="discover-stable bg-slate-50 py-6 text-slate-950 sm:py-10">
      <Container>
        <div className="mx-auto max-w-6xl">
          <div data-home-hero="premium-indigo" className="rounded-3xl border border-indigo-900/20 bg-[#24135e] px-5 py-9 text-white shadow-lg shadow-indigo-950/10 sm:px-10 sm:py-12" style={{ backgroundImage: heroBackground }}>
            <div className="max-w-3xl">
              <p className="text-sm font-semibold tracking-wide text-[#a5f3fc]">Built in Ghana · Learn, create and grow</p>
              <h1 className="mt-3 text-3xl font-extrabold leading-tight text-white sm:text-5xl">Your world of learning, creativity and AI</h1>
              <p className="mt-4 max-w-2xl text-base leading-7 text-[#e0f2fe] sm:text-lg">
                Prepare for BECE, WASSCE and Teacher Promotion, build digital skills, write with confidence and explore new opportunities — all with Giga3 AI.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href={FREE_SIGNUP_HREF} className={`inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#5eead4] px-5 py-3 font-bold text-[#082f49] shadow-sm hover:ring-2 hover:ring-white/70 ${darkFocus}`} style={{ backgroundImage: signupBackground }}>Get started free <ArrowRight className="h-4 w-4" aria-hidden /></Link>
                <Link href="/gigalearn/academy/workspace/#progress" className={`inline-flex min-h-[48px] items-center justify-center rounded-xl border-2 border-[#cffafe] bg-[#173b79] px-5 py-3 font-semibold text-white hover:bg-[#24135e] ${darkFocus}`}>Continue learning</Link>
              </div>
              <p className="mt-4 text-sm leading-6 text-[#e0f2fe]">Explore free resources first. Premium tools use credits; paid plans are priced in Ghana cedis.</p>
            </div>
          </div>

          <nav aria-label="Explore Giga3 AI learning and awards" className="mt-8">
            <h2 className="text-2xl font-bold text-slate-950">Choose what you want to do</h2>
            <p className="mt-2 text-sm leading-6 text-slate-700">Go directly to the tools that matter to you.</p>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {primary.map(({ name, description, href, action, icon: Icon, tone, links }) => (
                <article key={name} className="flex min-w-0 flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                  <span className={`mb-3 inline-flex h-12 w-12 items-center justify-center rounded-xl ${tone}`}><Icon className="h-6 w-6" aria-hidden /></span>
                  <h3 className="text-lg font-bold leading-snug text-slate-950">{name}</h3>
                  <p className="mt-2 flex-1 text-sm leading-6 text-slate-700">{description}</p>
                  <Link href={href} className={`mt-4 flex min-h-[44px] items-center justify-between gap-2 rounded-xl px-3 py-2 text-sm font-bold ${tone} ${focus}`}>{action}<ArrowRight className="h-4 w-4 shrink-0" aria-hidden /></Link>
                  <div className="mt-2 flex flex-wrap gap-x-4">
                    {links.map(([label, url]) => <Link key={url} href={url} className={`inline-flex min-h-[44px] items-center py-2 text-sm font-medium text-blue-800 underline underline-offset-4 ${focus}`}>{label}</Link>)}
                  </div>
                </article>
              ))}
            </div>
          </nav>

          <section aria-labelledby="home-worlds" className="mt-9 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
            <h2 id="home-worlds" className="text-xl font-bold text-slate-950">Learning worlds for every stage</h2>
            <p className="mt-2 text-sm leading-6 text-slate-700">Start with the right level and build confidence step by step.</p>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {LEARNING_WORLDS.map((world, index) => (
                <Link key={world.id} href={`/gigalearn/?world=${world.id}`} className={`flex min-w-0 flex-col gap-1 rounded-xl p-4 ${["bg-emerald-50 text-emerald-950", "bg-blue-50 text-blue-950", "bg-violet-50 text-violet-950", "bg-amber-50 text-amber-950"][index]} ${focus}`}>
                  <strong>{world.title}</strong><span className="text-sm font-semibold">{world.grades}</span><span className="text-sm leading-6">{world.activity}</span><ArrowRight className="mt-1 h-4 w-4" aria-hidden />
                </Link>
              ))}
            </div>
          </section>

          <section aria-labelledby="home-tools" className="mt-9">
            <h2 id="home-tools" className="text-2xl font-bold text-slate-950">Create, work and connect</h2>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {tools.map(({ name, description, href, icon: Icon }) => (
                <Link key={href} href={href} className={`flex min-w-0 items-center gap-3 rounded-xl border border-slate-200 bg-white p-4 text-slate-950 shadow-sm ${focus}`}>
                  <Icon className="h-6 w-6 shrink-0 text-blue-800" aria-hidden /><span className="min-w-0 flex-1"><strong className="block">{name}</strong><span className="block text-sm leading-6 text-slate-700">{description}</span></span><ArrowRight className="h-4 w-4 shrink-0 text-blue-800" aria-hidden />
                </Link>
              ))}
            </div>
          </section>
          <section aria-labelledby="home-more" className="mt-9">
            <h2 id="home-more" className="text-2xl font-bold text-slate-950">Explore the full Giga3 AI ecosystem</h2>
            <p className="mt-2 text-sm leading-6 text-slate-700">More ways to learn, collaborate and build. Some tools require an account or eligible plan.</p>
            <div className="mt-4 grid grid-cols-1 items-start gap-4 lg:grid-cols-3">
              {extraGroups.map(group => (
                <section key={group.id} aria-labelledby={`home-group-${group.id}`} className={`min-w-0 rounded-2xl p-4 ${group.tone}`}>
                  <h3 id={`home-group-${group.id}`} className="text-lg font-bold">{group.title}</h3>
                  <ul className="mt-3 space-y-2">
                    {group.items.map(({name, href, icon: Icon}) => (
                      <li key={name}><Link href={href} className={`flex min-h-[44px] items-center gap-3 rounded-xl bg-white px-3 py-2 text-sm font-semibold text-slate-900 ${focus}`}><Icon className="h-5 w-5 shrink-0 text-blue-800" aria-hidden /><span className="min-w-0 flex-1">{name}</span><ArrowRight className="h-4 w-4 shrink-0" aria-hidden /></Link></li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
            <Link href="/features/" className={`mt-4 inline-flex min-h-[44px] items-center gap-2 text-sm font-bold text-blue-800 underline underline-offset-4 ${focus}`}>Explore all features <ArrowRight className="h-4 w-4" aria-hidden /></Link>
          </section>
          <section aria-labelledby="home-return" className="mt-9 rounded-2xl bg-[#24135e] p-5 text-white sm:p-7" style={{ backgroundImage: returnBackground }}>
            <h2 id="home-return" className="text-xl font-bold text-white">Keep learning. Keep growing.</h2>
            <p className="mt-2 text-sm leading-6 text-blue-100">Continue browser-local Academy activities on this device, or open your signed-in Academy account records separately. Try a fresh practice set or choose a paid plan when you need additional credits.</p>
            <div className="mt-4 flex flex-wrap gap-3">
              <Link href="/gigalearn/academy/workspace/#progress" className={`inline-flex min-h-[44px] items-center rounded-xl bg-white px-4 py-3 font-semibold text-blue-950 ${darkFocus}`}>Workspace progress (this browser)</Link>
              <Link href="/gigalearn/?tab=my-learning" className={`inline-flex min-h-[44px] items-center rounded-xl border border-blue-200 px-4 py-3 font-semibold text-white ${darkFocus}`}>My learning progress</Link>
              <Link href="/gigalearn/exam/" className={`inline-flex min-h-[44px] items-center rounded-xl border border-blue-200 px-4 py-3 font-semibold text-white ${darkFocus}`}>Practise again</Link>
              <Link href="/gigalearn/academy/workspace/#certificates" className={`inline-flex min-h-[44px] items-center rounded-xl border border-blue-200 px-4 py-3 font-semibold text-white ${darkFocus}`}>Workspace certificates (this browser)</Link>
              <Link href="/gigalearn/academy/my/" className={`inline-flex min-h-[44px] items-center rounded-xl border border-blue-200 px-4 py-3 font-semibold text-white ${darkFocus}`}>Account courses</Link>
              <Link href="/gigalearn/academy/certificates/" className={`inline-flex min-h-[44px] items-center rounded-xl border border-blue-200 px-4 py-3 font-semibold text-white ${darkFocus}`}>Account certificates</Link>
              <Link href="/pricing/" className={`inline-flex min-h-[44px] items-center rounded-xl border border-blue-200 px-4 py-3 font-semibold text-white ${darkFocus}`}>Compare plans</Link>
            </div>
          </section>
          <div className="mt-6 flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4 text-sm leading-6 text-slate-800">
            <ShieldCheck className="mt-1 h-5 w-5 shrink-0 text-emerald-800" aria-hidden />
            <div><strong className="block text-slate-950">Stay informed and in control</strong> Read our <Link href="/legal/privacy/" className={`font-semibold text-blue-800 underline ${focus}`}>privacy policy</Link>, <Link href="/legal/security/" className={`font-semibold text-blue-800 underline ${focus}`}>security information</Link>, <Link href="/legal/terms/" className={`font-semibold text-blue-800 underline ${focus}`}>terms</Link> and <Link href="/help/" className={`font-semibold text-blue-800 underline ${focus}`}>help centre</Link>. Use your own account to access private learning progress. Learn <Link href="/about/" className={`font-semibold text-blue-800 underline ${focus}`}>about Giga3 AI</Link> or <Link href="/contact/" className={`font-semibold text-blue-800 underline ${focus}`}>contact support</Link>.</div>
          </div>
        </div>
      </Container>
    </section>
  );
}
