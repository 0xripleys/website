import { Github, Linkedin, Mail, BookOpen } from "lucide-react";
import Dumbbell from "lucide-react/dist/esm/icons/dumbbell";
import Volleyball from "lucide-react/dist/esm/icons/volleyball";
// ProjectCard removed in favor of a simple vertical list
import { InterestCard } from "./components/InterestCard";
import { ImageWithFallback } from "./components/figma/ImageWithFallback";

export default function App() {
  const projects = [
    {
      title: "Suilend",
      description: "This is a permissionless lending protocol on the Sui blockchain (Comparable to Aave, Compound on Ethereum). It currently holds over 700M USD in total assets. I wrote this from scratch and carried it through an audit to production. There were no issues found in the audit and the protocol has never had an exploit.",
      image: "",
      tags: ["Move", "Crypto"],
      liveUrl: "https://suilend.fi/",
      githubLinks: [
        { href: "https://github.com/suilend/suilend", label: "Protocol Repo" }
      ]
    },
    {
      title: "Sui LST Standard",
      description: "I designed and implemented the liquid staking token standard for the Sui blockchain. This currently has 200M+ USD in total assets staked. I also made some contributions to the Mysten Core repo.",
      tags: ["Move", "Rust"],
      githubLinks: [
        { href: "https://github.com/MystenLabs/sui/pulls?q=is%3Apr+author%3A0xripleys+is%3Aclosed", label: "Core contributions" },
        { href: "https://github.com/suilend/liquid-staking", label: "Liquid Staking implementation" }
      ]
    },
    {
      title: "Solend",
      description: "I was the primary maintainer of the Solend protocol on the Solana blockchain. I did a pretty big re-write of the codebase to make it safer post the FTX collapse in 2022.",
      tags: ["Rust"],
      liveUrl: "https://save.finance/",
      githubLinks: [
        { href: "https://github.com/solendprotocol/solana-program-library", label: "Solend Repo" }
      ]
    }
  ];

  const interests = [
    {
      icon: BookOpen,
      title: "Reading",
      href: "https://www.goodreads.com/user/show/102413220"
    },
    {
      icon: Dumbbell,
      title: "Muay Thai",
    },
    {
      icon: Volleyball,
      title: "Tennis",
    }
  ];

  return (
    <div className="bg-white min-h-screen">
      {/* Navigation */}
      <nav className="sticky top-0 bg-white border-b border-gray-200 z-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <span className="text-gray-900">Neerajen</span>
            <div className="flex gap-6">
              <a href="#about" className="text-gray-600 hover:text-gray-900 transition-colors">About</a>
              <a href="#projects" className="text-gray-600 hover:text-gray-900 transition-colors">Projects</a>
              <a href="#interests" className="text-gray-600 hover:text-gray-900 transition-colors">Interests</a>
              <a href="#contact" className="text-gray-600 hover:text-gray-900 transition-colors">Contact</a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="about" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <ImageWithFallback 
              src="/images/me.jpeg"
              alt="Profile"
              className="w-64 h-64 rounded-full object-cover shadow-lg"
            />
            <div className="flex-1 text-center md:text-left">
              <h1 className="text-gray-900 mb-4">Hi, I'm Neerajen</h1>
              <p className="text-xl text-gray-600 mb-6">
                I'm a software developer.
              </p>
              <p className="text-gray-600 mb-6">
                I primarily specialize in building products around crypto and trading, but I'm interested in any fun, technical challenges.
              </p>
              <div className="flex gap-4 justify-center md:justify-start">
                <a href="https://github.com/0xripleys" target="_blank" rel="noopener noreferrer" 
                   className="w-10 h-10 bg-gray-900 text-white rounded-full flex items-center justify-center hover:bg-gray-700 transition-colors">
                  <Github size={20} />
                </a>
                <a href="https://www.linkedin.com/in/neerajen/" target="_blank" rel="noopener noreferrer"
                   className="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors">
                  <Linkedin size={20} />
                </a>
                <a href="mailto:neerajen.sritharan@gmail.com"
                   className="w-10 h-10 bg-gray-600 text-white rounded-full flex items-center justify-center hover:bg-gray-700 transition-colors">
                  <Mail size={20} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-gray-900 mb-4 text-center">Some relevant (public) work</h2>
          <div className="space-y-8">
            {projects.map((project) => (
              <div key={project.title} className="bg-white border border-gray-200 rounded-lg p-6">
                <div className="flex flex-col gap-3">
                  <h3>{project.title}</h3>
                  {project.description && (
                    <p className="text-gray-600">{project.description}</p>
                  )}
                  {project.tags?.length ? (
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span key={tag} className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">
                          {tag}
                        </span>
                      ))}
                    </div>
                  ) : null}
                  <div className="flex flex-wrap gap-4">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:text-blue-700 transition-colors"
                      >
                        Live
                      </a>
                    )}
                    {Array.isArray((project as any).githubLinks) && (project as any).githubLinks.length
                      ? (project as any).githubLinks.map((link: { href: string; label?: string }) => (
                          <a
                            key={link.href}
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-gray-700 hover:text-gray-900 transition-colors"
                          >
                            {link.label ?? 'GitHub'}
                          </a>
                        ))
                      : project.githubUrl ? (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-gray-700 hover:text-gray-900 transition-colors"
                          >
                            GitHub
                          </a>
                        ) : null}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interests Section */}
      <section id="interests" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-gray-900 mb-4 text-center">My Interests</h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            Beyond coding, I have a diverse range of interests that keep me inspired and creative.
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {interests.map((interest) => (
              <InterestCard key={interest.title} {...interest} />
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-gray-900 mb-4">Get In Touch</h2>
          <p className="text-gray-600 mb-8">
            I'm always open to new opportunities and collaborations. Feel free to reach out!
          </p>
          <a 
            href="mailto:neerajen.sritharan@gmail.com"
            className="inline-flex items-center gap-2 bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Mail size={20} />
            Send Me an Email
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 sm:px-6 lg:px-8 border-t border-gray-200">
        <div className="max-w-6xl mx-auto text-center text-gray-600">
          <p>© 2025 Neerajen. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
