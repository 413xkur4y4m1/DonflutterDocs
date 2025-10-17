import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"


const designPatterns = [
    { 
        title: "Component-Based Architecture", 
        description: "The UI is built as a set of reusable, encapsulated components found in `src/components`, facilitating maintenance, scalability, and code reuse."
    },
    { 
        title: "Provider Pattern", 
        description: "React's Context API manages global state like authentication (`src/context/AuthContext.tsx`), avoiding prop drilling and centralizing state logic."
    },
    { 
        title: "Hook Pattern", 
        description: "Custom hooks (e.g., `useAuth.ts`, `use-mobile.tsx`) encapsulate and reuse stateful logic across components, improving readability."
    },
    { 
        title: "File-Based Routing", 
        description: "Next.js uses the file system (`src/app`) to define routes, simplifying route management and promoting an intuitive project structure."
    },
    { 
        title: "Server Actions", 
        description: "React Server Actions (`src/lib/actions.ts`) allow server-side code execution from client components, simplifying data mutations without explicit API endpoints."
    }
];

const frontendTasks = [
  { name: "Daniel Meza", role: "Design & Responsiveness", tasks: "Oversee design consistency, manage Tailwind CSS style guide, and ensure responsive UI adaptation." },
  { name: "Daniel Arzate", role: "Frames & Modals", tasks: "Develop complex UI components like modals and dialogs using Shadcn/ui, ensuring functionality and state management." },
  { name: "Daniel Alejandro", role: "Animations", tasks: "Integrate smooth animations and transitions to enhance user experience without harming performance." },
  { name: "Kevin Sando", role: "Icons & Visual Assets", tasks: "Manage and optimize all visual assets, including icons from Lucide-React and images, for efficient loading." },
  { name: "Juan Pablo", role: "Reactivity & State Logic", tasks: "Handle client-side state with React Contexts and custom hooks, managing data flow and UI updates." },
  { name: "Said Diaz", role: "TypeScript & Typing", tasks: "Ensure code quality with strict TypeScript typing, defining interfaces and resolving type-related issues." },
];

const backendTasks = [
  { name: "Daniel Meza", role: "User & Profile Management", nodes: "`alumno`, `users`, `administrador`", tasks: "Implement CRUD for user profiles and manage data synchronization." },
  { name: "Daniel Arzate", role: "Material & Loan Management", nodes: "`materiales`, `prestamos`", tasks: "Develop logic for material inventory and loan status (active, returned, lost)." },
  { name: "Daniel Alejandro", role: "Debt & Payment Management", nodes: "`adeudos`, `pago`", tasks: "Create functionality for generating and settling debts for lost or damaged materials." },
  { name: "Kevin Sando", role: "Admin Auditing & Monitoring", nodes: "`admin_access`, `admin_activity`", tasks: "Implement logging for admin access events and significant system activities." },
  { name: "Juan Pablo", role: "Real-time Synchronization", nodes: "N/A", tasks: "Implement Firebase listeners to ensure the UI reacts in real-time to database changes (e.g., `prestamos`)." },
  { name: "Said Diaz", role: "Business Logic & Backend Notifications", nodes: "N/A", tasks: "Orchestrate interactions between database nodes and trigger business logic (e.g., creating a debt from a 'lost' loan)." },
];


export function ProjectDocs() {
  return (
    <Accordion type="single" collapsible className="w-full" defaultValue="item-1">
      <AccordionItem value="item-1">
        <AccordionTrigger className="text-xl font-headline">Design Patterns and Architecture</AccordionTrigger>
        <AccordionContent>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 pt-4">
                {designPatterns.map(pattern => (
                    <Card key={pattern.title}>
                        <CardHeader>
                            <CardTitle>{pattern.title}</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-muted-foreground">{pattern.description}</p>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-2">
        <AccordionTrigger className="text-xl font-headline">Team Task Distribution</AccordionTrigger>
        <AccordionContent>
            <Tabs defaultValue="frontend" className="w-full pt-4">
                <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="frontend">Frontend Team</TabsTrigger>
                    <TabsTrigger value="backend">Backend Team</TabsTrigger>
                </TabsList>
                <TabsContent value="frontend">
                    <TaskTable tasks={frontendTasks} isBackend={false} />
                </TabsContent>
                <TabsContent value="backend">
                    <TaskTable tasks={backendTasks} isBackend={true} />
                </TabsContent>
            </Tabs>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  )
}

function TaskTable({ tasks, isBackend }: { tasks: any[], isBackend: boolean }) {
    return (
        <Card className="mt-4">
            <CardContent className="p-0">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead className="w-[150px]">Member</TableHead>
                            <TableHead>Role / Responsibility</TableHead>
                            {isBackend && <TableHead>Firebase Nodes</TableHead>}
                            <TableHead>Core Tasks</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {tasks.map((task) => (
                            <TableRow key={task.name}>
                                <TableCell className="font-medium">{task.name}</TableCell>
                                <TableCell>{task.role}</TableCell>
                                {isBackend && <TableCell><code className="font-code text-primary">{task.nodes}</code></TableCell>}
                                <TableCell className="text-muted-foreground">{task.tasks}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    );
}