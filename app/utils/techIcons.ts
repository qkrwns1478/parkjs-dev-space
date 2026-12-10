import { 
  // Frontend
  SiReact, SiVuedotjs, SiJquery, SiBootstrap,
  // Languages
  SiOpenjdk, SiJavascript, SiTypescript, SiPython, SiC, SiCplusplus, SiRuby, SiPhp, SiKotlin,
  // Backend
  SiNextdotjs, SiNodedotjs, SiExpress, SiFlask, SiSpring, SiSpringboot,
  // CSS
  SiTailwindcss, SiFramer,
  // Databases
  SiMongodb, SiMysql, SiMariadb, SiPostgresql, SiClickhouse, SiPrisma, SiRedis,
  // Cloud/DevOps
  SiVercel, SiApachekafka, SiTerraform, SiPrometheus, SiGrafana, SiGithubactions,
  // Build Tools
  SiGradle, SiVite,
  // AI & Python
  SiFastapi, SiLangchain, SiOllama, SiModelcontextprotocol, SiSqlite, SiHibernate
} from 'react-icons/si';
import { RiOpenaiFill, RiSupabaseFill } from "react-icons/ri";

import { FaAws, FaCode, FaDatabase, FaDocker, FaTools, FaCog, FaMicrochip } from 'react-icons/fa';

export type IconComponent = React.ComponentType<{ className?: string }>;

export const techIconMap: Record<string, IconComponent> = {
  // Frontend Frameworks
  'React': SiReact,
  'Vue.js': SiVuedotjs,
  'Next.js': SiNextdotjs,
  'jQuery': SiJquery,
  'Bootstrap': SiBootstrap,
  
  // Languages
  'Java': SiOpenjdk,
  'JavaScript': SiJavascript,
  'TypeScript': SiTypescript,
  'Python': SiPython,
  'C': SiC,
  'C++': SiCplusplus,
  'Ruby': SiRuby,
  'PHP': SiPhp,
  'Kotlin': SiKotlin,
  
  // Backend Frameworks
  'Node.js': SiNodedotjs,
  'Express': SiExpress,
  'Flask': SiFlask,
  'Spring': SiSpring,
  'Springboot': SiSpringboot,
  'Spring Boot': SiSpringboot,
  
  // CSS
  'TailwindCSS': SiTailwindcss,
  'Framer': SiFramer,
  
  // Databases
  'MongoDB': SiMongodb,
  'MySQL': SiMysql,
  'MariaDB': SiMariadb,
  'PostgreSQL': SiPostgresql,
  'ClickHouse': SiClickhouse,
  'Prisma': SiPrisma,
  'Supabase': RiSupabaseFill,
  'Redis': SiRedis,
  'SQLite': SiSqlite,
  'JPA': SiHibernate,
  'FastAPI': SiFastapi,

  // AI
  'OpenAI': RiOpenaiFill,
  'Ollama': SiOllama,
  'LangGraph': SiLangchain,
  'MCP': SiModelcontextprotocol,
  'Langfuse': FaCode,

  // Cloud & DevOps
  'AWS': FaAws,
  'AWS EC2': FaAws,
  'Terraform': SiTerraform,
  'GitHub Actions': SiGithubactions,
  'Docker': FaDocker,
  'Vercel': SiVercel,
  'Kafka': SiApachekafka,
  'Prometheus': SiPrometheus,
  'Grafana': SiGrafana,
  'Loki': SiGrafana,
  
  // Build Tools & State Management
  'Gradle': SiGradle,
  'Vite': SiVite,
  'Zustand': FaDatabase,
  
  // Development Tool
  'GDB': FaTools,
  'QEMU': FaCog,
  'Makefile': FaTools,
  'Jinja': FaCode,
  'STM32F': FaMicrochip,
  'Embedded C': FaMicrochip,
};

export const getTechIcon = (techName: string): IconComponent | null => {
  return techIconMap[techName] || null;
};

export const availableTechStacks = Object.keys(techIconMap);
