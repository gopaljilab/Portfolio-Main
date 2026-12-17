import { OPEN_SOURCE_REPOS, OPEN_SOURCE_STATS } from "@/data/openSourceContributions";
import { PROJECTS } from "@/data/projects";

function project(id: string) {
  const item = PROJECTS.find(p => p.id === id)!;
  return { label: item.title, href: item.secondaryLinks.find(link => link.icon === "github")?.url };
}

const munim = { label: "MUNIM", href: "https://github.com/gopaljilab/MUNIM" };
const mealSync = project("mealsync");
const portfolio = { label: "Personal portfolio", href: "https://github.com/gopaljilab/Portfolio-Main" };
const internship = { label: "NativeSoftTech internship", href: "#experience" };
const algorithms = OPEN_SOURCE_REPOS.find(r => r.fullName === "TheAlgorithms/Java")!;

export interface Skill {
  id: string;
  numeral: string;
  name: string;
  title: string;
  category: string;
  mascot: string;
  description: string;
  source: string;
  topics: readonly string[];
  uses: readonly { label: string; href?: string }[];
}

export const skills = [
  {
    id: "react", numeral: "I", name: "React", title: "The Composer",
    category: "Frontend Development", mascot: "A smiling atom wrapped in three orbits",
    description: "Building interfaces from small components that share state.",
    source: "I taught myself React while building MUNIM and MealSync.",
    topics: ["Component design and reuse", "Props and state", "Hooks and event handlers", "Connecting a UI to an API"],
    uses: [munim, mealSync, portfolio],
  },
  {
    id: "js", numeral: "II", name: "JavaScript", title: "The Spark",
    category: "Programming Language", mascot: "A little browser window waving a gloved hand",
    description: "Making pages respond to clicks, input and fresh data.",
    source: "I learned through independent study and hands-on frontend development.",
    topics: ["ES6+ syntax", "Promises and async/await", "DOM events", "Fetching data from APIs"],
    uses: [{ label: "Interactive portfolio features", href: portfolio.href }, project("om-restaurant")],
  },
  {
    id: "ts", numeral: "III", name: "TypeScript", title: "The Guardian",
    category: "Programming Language", mascot: "A lime-edged shield standing guard",
    description: "Catching mismatched data before it reaches the screen.",
    source: "I learned by typing React components and the data they receive.",
    topics: ["Static type checking", "Interfaces and type aliases", "Type-safe props", "Typed application data"],
    uses: [portfolio, mealSync, munim],
  },
  {
    id: "wind", numeral: "IV", name: "Tailwind CSS", title: "The Shaper",
    category: "UI Styling", mascot: "Two wind swirls in sunglasses",
    description: "Keeping layouts consistent from a phone to a wide screen.",
    source: "I practiced by styling responsive project interfaces, including this portfolio.",
    topics: ["Utility-first CSS", "Responsive breakpoints", "Flexbox and Grid", "Reusable styles and themes"],
    uses: [portfolio, mealSync, project("samarth-loan")],
  },
  {
    id: "java", numeral: "V", name: "Java", title: "The Architect",
    category: "Backend Engineering", mascot: "A smiling coffee cup with curling green steam and a raised fist",
    description: "Building backend systems with objects that each have a clear job.",
    source: "Core Java coursework, independent projects and my NativeSoftTech internship.",
    topics: ["Object-oriented programming", "Collections and exception handling", "JDBC and database connectivity"],
    uses: [munim, { label: "University Management System" }, { label: "Banking ATM Interface" }, internship],
  },
  {
    id: "spring", numeral: "VI", name: "Spring Boot", title: "The Cultivator",
    category: "Backend Framework", mascot: "A spring-green hexagon holding a sprouting leaf",
    description: "Turning business rules into services and REST endpoints.",
    source: "I worked with Spring Boot at NativeSoftTech and used version 4.1.1 with Java 21 in MUNIM.",
    topics: ["Application structure", "REST controllers", "Dependency injection", "Service and repository layers"],
    uses: [munim, internship],
  },
  {
    id: "api", numeral: "VII", name: "REST APIs", title: "The Messenger",
    category: "Backend Integration", mascot: "A cloud sending and receiving arrows",
    description: "Giving the frontend and backend a shared way to exchange data.",
    source: "I designed endpoints for backend projects and worked with OpenAPI in MealSync.",
    topics: ["HTTP methods", "Requests and responses", "JSON serialization", "Endpoint design and integration"],
    uses: [munim, mealSync, project("om-restaurant")],
  },
  {
    id: "postgres", numeral: "VIII", name: "PostgreSQL", title: "The Keeper",
    category: "Database Management", mascot: "A lavender elephant with a long curled trunk",
    description: "Modelling relationships and keeping records consistent.",
    source: "I designed MUNIM’s 21-table schema for PostgreSQL 17 and used Flyway for migrations.",
    topics: ["Relational modelling", "Schema design", "SQL queries", "Keys, constraints and migrations"],
    uses: [munim, mealSync],
  },
  {
    id: "sql", numeral: "IX", name: "SQL & MySQL", title: "The Archivist",
    category: "Database Engineering", mascot: "A stack of database cylinders carrying a report",
    description: "Turning raw records into reliable monthly reports.",
    source: "DBMS coursework and my SQL internship at RD Infro Technology.",
    topics: ["30+ queries with joins and subqueries", "Normalizing 10,000+ records across 12 tables", "Indexed views for monthly reporting"],
    uses: [{ label: "RD Infro Technology" }, { label: "University Management System" }, { label: "Banking ATM Interface" }],
  },
  {
    id: "docker", numeral: "X", name: "Docker", title: "The Voyager",
    category: "Containerization", mascot: "A smiling whale carrying a stack of containers",
    description: "Making local development environments easy to reproduce.",
    source: "I learned independently and used Compose to run PostgreSQL, Spring Boot and Nginx together in MUNIM.",
    topics: ["Images and containers", "Dockerfiles", "Multi-service environments", "Local development workflows"],
    uses: [munim, project("netshield")],
  },
  {
    id: "aws", numeral: "XI", name: "AWS", title: "The Explorer",
    category: "Cloud Computing", mascot: "A cloud adjusting a pair of sunglasses",
    description: "Exploring how cloud services host code and store files.",
    source: "AWS learning resources, the Bengaluru Builder Center and independent cloud practice.",
    topics: ["EC2 instances", "Lambda functions", "S3 object storage", "Deployment concepts with Amplify"],
    uses: [{ label: "AWS Amplify Your Ideas hackathon" }],
  },
  {
    id: "git", numeral: "XII", name: "Git & GitHub", title: "The Weaver",
    category: "Version Control & Open Source", mascot: "A little black cat connecting bright branching commits",
    description: "Keeping a shared history while contributors work in parallel.",
    source: "Personal projects, open-source collaboration and project administration during GSSoC.",
    topics: ["Git branching and merging", "Pull requests and reviews", "Coordinating changes across forks"],
    uses: [{ label: `${OPEN_SOURCE_STATS.mergedPRs} merged PRs`, href: "#open-source" }, { label: algorithms.fullName, href: algorithms.repoUrl }, project("clinical-insight-engine")],
  },
] as const satisfies readonly Skill[];

export type MascotId = typeof skills[number]["id"];
