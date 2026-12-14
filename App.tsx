import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { SkillCard } from './components/SkillCard';
import { ProjectCard } from './components/ProjectCard';
import { ProjectModal } from './components/ProjectModal';
import { NetworkBackground } from './components/NetworkBackground';
import { SkillCategory, Project } from './types';
import { Linkedin, Mail, ShieldAlert, Copy, Check, Briefcase, GraduationCap, Award, FileDown } from 'lucide-react';

const App: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [emailCopied, setEmailCopied] = useState(false);
  
  const contactEmail = "machadojoao2001@gmail.com";

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(contactEmail);
    setEmailCopied(true);
    setTimeout(() => setEmailCopied(false), 2000);
  };

  // --- Data ---
  const skillCategories: SkillCategory[] = [
    {
      title: "Sistemas & Virtualização",
      skills: [
        { name: "Windows Server, AD & GPO", icon: "Server" },
        { name: "VMware vSphere & Hyper-V", icon: "Database" },
        { name: "Microsoft 365 & Entra ID", icon: "Cloud" },
        { name: "Azure (fundamentos)", icon: "Cloud" },
        { name: "Linux (Ubuntu)", icon: "Terminal" },
      ]
    },
    {
      title: "Redes & Segurança",
      skills: [
        { name: "TCP/IP, DNS & DHCP", icon: "Network" },
        { name: "VLANs, Switching & Routing", icon: "Network" },
        { name: "Firewalls, VPN & Wi-Fi", icon: "ShieldCheck" },
        { name: "Controlo de acessos & Hardening", icon: "ShieldAlert" },
        { name: "Cisco Packet Tracer", icon: "Network" },
      ]
    },
    {
      title: "Operações & Automação",
      skills: [
        { name: "Patching & Monitorização (Zabbix, Wazuh)", icon: "Cpu" },
        { name: "Backup & Disaster Recovery", icon: "Database" },
        { name: "PowerShell, Bash, Python & SQL", icon: "Code2" },
        { name: "ITSM (ServiceNow, GLPI, OTRS)", icon: "Wrench" },
        { name: "Migrações & Documentação técnica", icon: "Wrench" },
      ]
    }
  ];

  const certifications = [
    { name: "EF SET English Certificate — C2 Proficient", issuer: "EF SET", status: "Abr 2023", done: true },
    { name: "MD-102: Microsoft 365 Endpoint Administrator", issuer: "Microsoft", status: "Em preparação", done: false },
    { name: "AZ-900: Microsoft Azure Fundamentals", issuer: "Microsoft", status: "Em preparação", done: false },
  ];

  const projects: Project[] = [
    {
      title: "VLAN Segmentation Lab",
      description: "Implementação de segmentação de rede usando VLANs para separar tráfego de gestão, utilizadores e IoT, aumentando a segurança interna.",
      longDescription: "Neste laboratório extensivo, configurei switches Cisco Catalyst para dividir a infraestrutura de rede em múltiplas VLANs dedicadas (Gestão, Colaboradores, IoT e Convidados). Configurei troncos 802.1Q e implementei encaminhamento inter-VLAN com a técnica 'Router-on-a-Stick'. Adicionalmente, apliquei Access Control Lists (ACLs) rigorosas para garantir que dispositivos na VLAN IoT não pudessem aceder à rede de Gestão, reduzindo significativamente a superfície de ataque lateral.",
      tags: ["Cisco", "Switching", "Security", "ACLs", "VLAN"],
      status: "Completed",
      links: []
    },
    {
      title: "Linux Server Hardening",
      description: "Configuração de um servidor Ubuntu segundo os benchmarks CIS. Configuração de UFW, SSH Keys e Fail2Ban para mitigar ataques de força bruta.",
      longDescription: "Segundo os rigorosos benchmarks CIS para Ubuntu Server, realizei o hardening completo de uma instância VPS crítica. As ações incluíram: configuração de firewall UFW com política 'deny by default', desativação total do login root via SSH, implementação exclusiva de autenticação baseada em chaves Ed25519, e configuração do Fail2Ban para banir IPs automaticamente após tentativas falhas de login. Também realizei auditoria de permissões de ficheiros críticos e configurei atualizações de segurança automáticas.",
      tags: ["Linux", "Hardening", "SSH", "UFW", "Fail2Ban"],
      status: "In Progress",
       links: []
    },
    {
      title: "Wireshark Traffic Analysis",
      description: "Análise de capturas de pacotes para identificar anomalias de rede e assinaturas de malware simuladas em ambiente controlado.",
      longDescription: "Utilizei o Wireshark para analisar ficheiros PCAP gerados durante uma simulação de ataque Red Team vs Blue Team. Identifiquei com sucesso padrões de varredura de portas (SYN scans), tentativas de exfiltração de dados via DNS tunneling e credenciais transmitidas em texto claro (HTTP/Telnet). O projeto culminou num relatório forense detalhado documentando os vetores de ataque, timestamps precisos e recomendações de mitigação para firewall.",
      tags: ["Forensics", "Networking", "Analysis", "Wireshark", "PCAP"],
      status: "Completed",
      links: []
    }
  ];

  return (
    // Removida a classe bg-cyber-bg daqui para permitir ver o canvas atrás, o body já tem a cor de fundo
    <div className="min-h-screen text-cyber-text font-sans selection:bg-cyber-neon selection:text-cyber-bg relative overflow-x-hidden">
      
      {/* Background Animado */}
      <NetworkBackground />

      {/* Navbar com z-index alto */}
      <div className="relative z-50">
        <Navbar />
      </div>

      {/* Conteúdo Principal */}
      <div className="relative z-10">
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Hero Section */}
          <Hero />

          {/* About Section */}
          <section id="sobre" className="py-20 md:py-32 border-b border-cyber-dim/10 bg-cyber-bg/80 backdrop-blur-md rounded-xl my-8 p-8 border border-cyber-dim/20 shadow-lg">
            <div className="flex flex-col md:flex-row gap-12 items-start">
              <div className="md:w-1/2">
                <h2 className="section-title text-3xl font-mono font-bold text-white mb-8 flex items-center">
                  <span className="text-cyber-neon mr-2">01.</span> Sobre Mim
                </h2>
                <div className="space-y-4 text-lg">
                  <p>
                    Sou <span className="text-cyber-neon">Administrador de Sistemas</span> com cerca de 4 anos de experiência em ambientes hospitalares e empresariais onde a disponibilidade dos serviços é crítica. Administro Windows Server, Active Directory e Linux sobre plataformas de virtualização (VMware, Hyper-V), e já conduzi implementações de domínios, migrações de bastidores e projetos de renovação tecnológica.
                  </p>
                  <p>
                    No entanto, a minha verdadeira paixão reside na infraestrutura que conecta o mundo. Sou estudante de <span className="text-cyber-neon">Redes e Segurança Informática no IPCA</span>, onde aprofundo os meus conhecimentos em cibersegurança ofensiva e defensiva.
                  </p>
                  <p>
                    O meu objetivo é compreender não apenas como construir redes robustas, mas também como defendê-las contra ameaças modernas. Passo o meu tempo livre a configurar laboratórios, a estudar Linux e a explorar novas ferramentas de segurança.
                  </p>
                </div>
              </div>
              {/* Visual element for About */}
              <div className="md:w-1/2 flex justify-center items-center">
                <div className="relative group">
                  <div className="absolute -inset-1 bg-gradient-to-r from-cyber-neon to-cyber-dim rounded-lg blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
                  <div className="relative bg-cyber-dark p-8 rounded-lg border border-cyber-dim/30 text-center">
                    <img 
                      src="/foto.jpg" 
                      alt="João Machado" 
                      className="w-48 h-48 rounded-full border-4 border-cyber-neon/50 object-cover mx-auto mb-6 shadow-[0_0_20px_rgba(102,252,241,0.3)]"
                      referrerPolicy="no-referrer"
                      onError={(e) => {
                        e.currentTarget.src = "https://ui-avatars.com/api/?name=Jo%C3%A3o+Machado&background=0D1117&color=66FCF1&size=400&font-size=0.33";
                      }}
                    />
                    <p className="font-mono text-sm text-cyber-dim">
                      "Security is not a product, but a process."
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Experience & Education Section */}
          <section id="experiencia" className="py-20 md:py-32">
            <h2 className="text-3xl font-mono font-bold text-white mb-12 flex items-center w-full">
              <span className="text-cyber-neon mr-2">02.</span> Experiência & Educação
              <span className="ml-4 h-px bg-cyber-dim/30 flex-grow max-w-xs"></span>
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              {/* Experience */}
              <div>
                <h3 className="text-2xl font-bold text-white mb-8 flex items-center">
                  <Briefcase className="w-6 h-6 text-cyber-neon mr-3" />
                  Experiência Profissional
                </h3>
                <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-cyber-dim/50 before:to-transparent">
                  
                  {/* Função atual */}
                  <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                    <div className="flex items-center justify-center w-10 h-10 rounded-full border border-cyber-neon bg-cyber-dark text-cyber-neon shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-[0_0_10px_rgba(102,252,241,0.2)] z-10">
                      <Briefcase className="w-4 h-4" />
                    </div>
                    <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-cyber-dark/80 backdrop-blur p-6 rounded-lg border border-cyber-dim/20 hover:border-cyber-neon/50 transition-colors">
                      <div className="flex flex-col mb-4">
                        <h4 className="font-bold text-lg text-white">Administrador de Sistemas / Técnico de Suporte de TI</h4>
                        <span className="text-cyber-neon font-mono text-sm">Grupo empresarial</span>
                        <span className="text-cyber-dim text-xs mt-1">Novembro 2026 – Presente</span>
                      </div>
                      <ul className="text-sm text-cyber-text space-y-2">
                        <li className="flex items-start"><span className="text-cyber-neon mr-2">▸</span><span>Administro a infraestrutura de TI do grupo: servidores Windows, Active Directory, Microsoft 365 e rede.</span></li>
                        <li className="flex items-start"><span className="text-cyber-neon mr-2">▸</span><span>Estruturo o manual de operações e a base de conhecimento de TI, com procedimentos, configurações e inventário documentados.</span></li>
                        <li className="flex items-start"><span className="text-cyber-neon mr-2">▸</span><span>Asseguro o suporte técnico aos utilizadores e o diagnóstico de incidentes de sistemas e rede.</span></li>
                      </ul>
                    </div>
                  </div>

                  {/* Saúde - setor público */}
                  <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                    <div className="flex items-center justify-center w-10 h-10 rounded-full border border-cyber-dim bg-cyber-dark text-cyber-dim shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                      <Briefcase className="w-4 h-4" />
                    </div>
                    <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-cyber-dark/80 backdrop-blur p-6 rounded-lg border border-cyber-dim/20 hover:border-cyber-dim/50 transition-colors">
                      <div className="flex flex-col mb-4">
                        <h4 className="font-bold text-lg text-white">Técnico de Sistemas e Tecnologias de Informação</h4>
                        <span className="text-cyber-neon font-mono text-sm">Unidade de saúde (setor público)</span>
                        <span className="text-cyber-dim text-xs mt-1">Junho 2025 – Outubro 2026 | Santo Tirso, Portugal</span>
                      </div>
                      <ul className="text-sm text-cyber-text space-y-2">
                        <li className="flex items-start"><span className="text-cyber-neon mr-2">▸</span><span>Administrei servidores Windows Server e ambientes virtualizados (VMware, Hyper-V) que suportam sistemas clínicos críticos, garantindo disponibilidade, integridade e confidencialidade.</span></li>
                        <li className="flex items-start"><span className="text-cyber-neon mr-2">▸</span><span>Executei planos de patching e manutenção preventiva e corretiva em servidores e postos de trabalho.</span></li>
                        <li className="flex items-start"><span className="text-cyber-neon mr-2">▸</span><span>Monitorizei a infraestrutura e atuei como ponto de escalonamento para incidentes complexos de sistemas e rede.</span></li>
                        <li className="flex items-start"><span className="text-cyber-neon mr-2">▸</span><span>Implementei políticas de segurança da informação: backups, controlo de acessos e recuperação de desastres.</span></li>
                        <li className="flex items-start"><span className="text-cyber-neon mr-2">▸</span><span>Implementei domínios Active Directory e geri GPOs para centenas de utilizadores: políticas de segurança, restrições de acesso e standardização dos postos de trabalho.</span></li>
                        <li className="flex items-start"><span className="text-cyber-neon mr-2">▸</span><span>Planeei e executei migrações de bastidores e projetos de renovação tecnológica, integrando novos sistemas clínicos e administrativos com impacto mínimo na operação.</span></li>
                        <li className="flex items-start"><span className="text-cyber-neon mr-2">▸</span><span>Automatizei tarefas operacionais recorrentes com scripts PowerShell, reduzindo erros manuais e tempo de execução.</span></li>
                        <li className="flex items-start"><span className="text-cyber-neon mr-2">▸</span><span>Geri a rede da unidade (VLANs, DNS/DHCP, firewalls, VPN) e resolvi incidentes de conectividade entre serviços.</span></li>
                        <li className="flex items-start"><span className="text-cyber-neon mr-2">▸</span><span>Documentei configurações, arquiteturas e procedimentos operacionais das soluções implementadas.</span></li>
                      </ul>
                    </div>
                  </div>

                  {/* Suporte local - saúde */}
                  <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                    <div className="flex items-center justify-center w-10 h-10 rounded-full border border-cyber-dim bg-cyber-dark text-cyber-dim shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                      <Briefcase className="w-4 h-4" />
                    </div>
                    <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-cyber-dark/80 backdrop-blur p-6 rounded-lg border border-cyber-dim/20 hover:border-cyber-dim/50 transition-colors">
                      <div className="flex flex-col mb-4">
                        <h4 className="font-bold text-lg text-white">Técnico de Suporte Local</h4>
                        <span className="text-cyber-neon font-mono text-sm">Empresa de serviços de TI (setor da saúde)</span>
                        <span className="text-cyber-dim text-xs mt-1">Julho 2024 – Junho 2025 | Santo Tirso, Portugal</span>
                      </div>
                      <ul className="text-sm text-cyber-text space-y-2">
                        <li className="flex items-start"><span className="text-cyber-neon mr-2">▸</span><span>Coordenei a distribuição em massa de atualizações e patches de segurança Windows num parque de mais de 300 equipamentos.</span></li>
                        <li className="flex items-start"><span className="text-cyber-neon mr-2">▸</span><span>Configurei e administrei servidores Windows Server e geri utilizadores em Active Directory.</span></li>
                        <li className="flex items-start"><span className="text-cyber-neon mr-2">▸</span><span>Resolvi incidentes críticos no terreno em várias unidades de saúde, em suporte presencial e remoto.</span></li>
                        <li className="flex items-start"><span className="text-cyber-neon mr-2">▸</span><span>Instalei, mantive e substituí hardware e equipamentos de rede, incluindo impressoras de rede.</span></li>
                      </ul>
                    </div>
                  </div>
                  
                  {/* Loja de informática */}
                  <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                    <div className="flex items-center justify-center w-10 h-10 rounded-full border border-cyber-dim bg-cyber-dark text-cyber-dim shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                      <Briefcase className="w-4 h-4" />
                    </div>
                    <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-cyber-dark/80 backdrop-blur p-6 rounded-lg border border-cyber-dim/20 hover:border-cyber-dim/50 transition-colors">
                      <div className="flex flex-col mb-4">
                        <h4 className="font-bold text-lg text-white">Técnico de Informática (Estágio Profissional)</h4>
                        <span className="text-cyber-neon font-mono text-sm">Loja e serviços de informática</span>
                        <span className="text-cyber-dim text-xs mt-1">Setembro 2020 – Agosto 2021 | Santo Tirso, Portugal</span>
                      </div>
                      <ul className="text-sm text-cyber-text space-y-2">
                        <li className="flex items-start"><span className="text-cyber-neon mr-2">▸</span><span>Geri a infraestrutura de TI de clientes empresariais: manutenção de servidores, backups e segurança.</span></li>
                        <li className="flex items-start"><span className="text-cyber-neon mr-2">▸</span><span>Projetei e instalei redes locais (LAN/Wi-Fi) em clientes: cablagem estruturada, switches e routers.</span></li>
                        <li className="flex items-start"><span className="text-cyber-neon mr-2">▸</span><span>Implementei sistemas de faturação (Primavera, PHC) e videovigilância (CCTV), com formação aos utilizadores.</span></li>
                        <li className="flex items-start"><span className="text-cyber-neon mr-2">▸</span><span>Diagnostiquei e reparei servidores, computadores e POS de clientes empresariais.</span></li>
                        <li className="flex items-start"><span className="text-cyber-neon mr-2">▸</span><span>Orientei estagiários, transmitindo boas práticas técnicas.</span></li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              {/* Education */}
              <div>
                <h3 className="text-2xl font-bold text-white mb-8 flex items-center">
                  <GraduationCap className="w-6 h-6 text-cyber-neon mr-3" />
                  Formação Académica
                </h3>
                <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-cyber-dim/50 before:to-transparent">
                  <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                    <div className="flex items-center justify-center w-10 h-10 rounded-full border border-cyber-neon bg-cyber-dark text-cyber-neon shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-[0_0_10px_rgba(102,252,241,0.2)] z-10">
                      <GraduationCap className="w-4 h-4" />
                    </div>
                    <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-cyber-dark/80 backdrop-blur p-6 rounded-lg border border-cyber-dim/20 hover:border-cyber-neon/50 transition-colors">
                      <div className="flex flex-col mb-2">
                        <h4 className="font-bold text-lg text-white">Redes e Segurança Informática</h4>
                        <span className="text-cyber-neon font-mono text-sm">IPCA / ETeSP</span>
                        <span className="text-cyber-dim text-xs mt-1">2025 – Presente · Trabalhador-estudante</span>
                      </div>
                      <p className="text-sm text-cyber-text">
                        Unidades relevantes: Administração de Redes e Sistemas, Segurança em Redes, Criptografia e Segurança Informática.
                      </p>
                    </div>
                  </div>

                  <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                    <div className="flex items-center justify-center w-10 h-10 rounded-full border border-cyber-dim bg-cyber-dark text-cyber-dim shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                      <GraduationCap className="w-4 h-4" />
                    </div>
                    <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-cyber-dark/80 backdrop-blur p-6 rounded-lg border border-cyber-dim/20 hover:border-cyber-dim/50 transition-colors">
                      <div className="flex flex-col mb-2">
                        <h4 className="font-bold text-lg text-white">Gestão e Programação de Sistemas Informáticos</h4>
                        <span className="text-cyber-neon font-mono text-sm">Curso Profissional (Nível 4 QEQ)</span>
                        <span className="text-cyber-dim text-xs mt-1">2016 – 2019 | Santo Tirso, Portugal</span>
                      </div>
                      <p className="text-sm text-cyber-text">
                        Programação (Bash, SQL, PHP, Java) e redes, concluído com estágio em contexto empresarial.
                      </p>
                    </div>
                  </div>
                </div>

                <h3 className="text-2xl font-bold text-white mt-16 mb-8 flex items-center">
                  <Award className="w-6 h-6 text-cyber-neon mr-3" />
                  Certificações
                </h3>
                <div className="space-y-4">
                  {certifications.map((cert, idx) => (
                    <div key={idx} className="bg-cyber-dark/80 backdrop-blur p-5 rounded-lg border border-cyber-dim/20 hover:border-cyber-neon/50 transition-colors flex items-start justify-between gap-4">
                      <div>
                        <h4 className="font-bold text-white">{cert.name}</h4>
                        <span className="text-cyber-neon font-mono text-sm">{cert.issuer}</span>
                      </div>
                      <span className={`shrink-0 text-xs font-mono px-2 py-1 rounded border ${cert.done ? 'border-cyber-neon/50 text-cyber-neon' : 'border-cyber-dim/40 text-cyber-dim'}`}>
                        {cert.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Skills Section */}
          <section id="skills" className="py-20 md:py-32">
             <h2 className="text-3xl font-mono font-bold text-white mb-12 flex items-center w-full">
              <span className="text-cyber-neon mr-2">03.</span> Competências Técnicas
              <span className="ml-4 h-px bg-cyber-dim/30 flex-grow max-w-xs"></span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {skillCategories.map((cat, idx) => (
                <SkillCard key={idx} category={cat} />
              ))}
            </div>
          </section>

          {/* Lab/Projects Section */}
          <section id="lab" className="py-20 md:py-32">
            <h2 className="text-3xl font-mono font-bold text-white mb-12 flex items-center w-full">
              <span className="text-cyber-neon mr-2">04.</span> Home Lab
              <span className="ml-4 h-px bg-cyber-dim/30 flex-grow max-w-xs"></span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map((proj, idx) => (
                <ProjectCard 
                  key={idx} 
                  project={proj} 
                  onClick={setSelectedProject}
                />
              ))}
            </div>
          </section>

          {/* Contact Section */}
          <section id="contacto" className="py-20 md:py-32 text-center max-w-2xl mx-auto bg-cyber-dark/60 backdrop-blur-md p-8 rounded-xl border border-cyber-dim/20 my-8 shadow-[0_0_30px_rgba(69,162,158,0.1)]">
            <h2 className="text-cyber-neon font-mono mb-4 text-lg">05. O que se segue?</h2>
            <h3 className="text-4xl font-bold text-white mb-6">Entre em Contacto</h3>
            <p className="text-cyber-text mb-10 text-lg">
              Estou sempre aberto a novas oportunidades na área de administração de sistemas, redes e segurança, ou apenas para trocar ideias sobre tecnologia. A minha caixa de entrada está sempre aberta.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <a 
                href={`mailto:${contactEmail}?subject=Contacto via Portfolio`}
                className="w-full sm:w-auto inline-flex justify-center items-center px-8 py-4 border border-cyber-neon text-cyber-bg bg-cyber-neon font-mono font-bold transition-all duration-300 rounded hover:-translate-y-1 hover:shadow-[0_0_20px_rgba(102,252,241,0.6)]"
              >
                <Mail className="mr-2 w-5 h-5" />
                Enviar E-mail
              </a>

              <button 
                onClick={handleCopyEmail}
                className="w-full sm:w-auto inline-flex justify-center items-center px-8 py-4 border border-cyber-dim text-cyber-neon hover:bg-cyber-neon/10 font-mono transition-all duration-300 rounded hover:-translate-y-1"
              >
                {emailCopied ? <Check className="mr-2 w-5 h-5" /> : <Copy className="mr-2 w-5 h-5" />}
                {emailCopied ? "Copiado!" : "Copiar Endereço"}
              </button>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-4">
              <a
                href="/cv-joao-machado.pdf"
                target="_blank"
                rel="noreferrer"
                className="w-full sm:w-auto inline-flex justify-center items-center px-8 py-4 border border-cyber-neon text-cyber-neon hover:bg-cyber-neon/10 font-mono font-bold transition-all duration-300 rounded hover:-translate-y-1"
              >
                <FileDown className="mr-2 w-5 h-5" />
                Descarregar CV
              </a>
              <a
                href="https://www.linkedin.com/in/joaomachado-sysadmin/"
                target="_blank"
                rel="noreferrer"
                className="w-full sm:w-auto inline-flex justify-center items-center px-8 py-4 border border-cyber-dim text-cyber-neon hover:bg-cyber-neon/10 font-mono transition-all duration-300 rounded hover:-translate-y-1"
              >
                <Linkedin className="mr-2 w-5 h-5" />
                LinkedIn
              </a>
            </div>
          </section>

        </main>

        {/* Footer */}
        <footer className="bg-cyber-dark/90 backdrop-blur py-8 text-center border-t border-cyber-dim/20 relative z-10">
          <div className="flex justify-center space-x-8 mb-6">
            <a href="https://www.linkedin.com/in/joaomachado-sysadmin/" target="_blank" rel="noreferrer" className="text-cyber-text hover:text-cyber-neon hover:drop-shadow-[0_0_8px_rgba(102,252,241,0.8)] transform hover:-translate-y-1 transition-all">
              <Linkedin className="w-6 h-6" />
            </a>
          </div>
          <p className="font-mono text-sm text-cyber-dim">
            System secured. &copy; 2026 João Machado
          </p>
          <p className="text-xs text-gray-600 mt-2">
            Built with React & Tailwind
          </p>
        </footer>
      </div>

      {/* Modal */}
      {selectedProject && (
        <ProjectModal 
          project={selectedProject} 
          onClose={() => setSelectedProject(null)} 
        />
      )}
    </div>
  );
};

export default App;