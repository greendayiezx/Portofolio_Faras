const skillGroups = [
  {
    category: 'Web Development',
    color: 'text-blue-400',
    border: 'border-blue-900/40',
    bg: 'bg-blue-950/10',
    dot: 'bg-blue-500',
    skills: ['HTML', 'CSS', 'JavaScript', 'Bootstrap', 'Laravel', 'Node.js', 'MySQL', 'XAMPP', 'DBeaver'],
  },
  {
    category: 'QA Testing — Automation & Manual',
    color: 'text-green-400',
    border: 'border-green-900/40',
    bg: 'bg-green-950/10',
    dot: 'bg-green-500',
    skills: ['Playwright', 'Robot Framework', 'Selenium', 'JMeter', 'Postman', 'Jira'],
  },
  {
    category: 'Penetration Testing',
    color: 'text-red-400',
    border: 'border-red-900/40',
    bg: 'bg-red-950/10',
    dot: 'bg-red-500',
    skills: ['Exploitation', 'Privilege Escalation', 'Post-Exploitation', 'Social Engineering', 'DoS/DDoS', 'Wireless Hacking', 'Mobile App Security'],
  },
  {
    category: 'Security & Monitoring',
    color: 'text-yellow-400',
    border: 'border-yellow-900/40',
    bg: 'bg-yellow-950/10',
    dot: 'bg-yellow-500',
    skills: ['SIEM (Wazuh)', 'Threat Detection', 'Log Analysis', 'NIDS (Snort, Zeek)', 'Incident Response (NIST)', 'Digital Forensics', 'Network Traffic Analysis'],
  },
  {
    category: 'OWASP Top 10',
    color: 'text-orange-400',
    border: 'border-orange-900/40',
    bg: 'bg-orange-950/10',
    dot: 'bg-orange-500',
    skills: ['SQL Injection', 'Broken Access Control', 'SSRF', 'Session Hijacking', 'Cryptographic Failures', 'Security Misconfiguration', 'XSS'],
  },
];

export default function SkillsSection() {
  return (
    <section id="skills" className="relative py-20 overflow-hidden">
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-96 h-96 bg-red-950/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Label */}
        <div className="flex items-center gap-3 mb-12">
          <span className="text-red-500 font-mono text-lg font-bold tracking-widest neon-text">&gt; SKILLS</span>
          <div className="flex-1 h-px bg-gradient-to-r from-[#8b0000]/60 to-transparent" />
        </div>

        <div className="mb-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            Hard <span className="text-red-600 neon-text">Skills</span>
          </h2>
          <p className="text-gray-500 text-sm font-mono mt-2">
            // Tech stack & domain expertise
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {skillGroups.map((group) => (
            <div
              key={group.category}
              className={`bg-[#0d0d0d] border ${group.border} rounded-sm p-5 space-y-3 hover:border-opacity-80 transition-all duration-300`}
            >
              <div className="flex items-center gap-2">
                <span className={`w-1.5 h-1.5 rounded-full ${group.dot}`} />
                <span className={`text-xs font-mono font-bold uppercase tracking-wider ${group.color}`}>
                  {group.category}
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className={`text-xs font-mono px-2 py-0.5 border ${group.border} ${group.bg} text-gray-400 rounded-sm`}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
