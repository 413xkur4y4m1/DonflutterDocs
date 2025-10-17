'use client';

import * as React from 'react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';

const designPatterns = [
  {
    title: 'Arquitectura Basada en Componentes (Component-Based Architecture)',
    description:
      'La interfaz de usuario está construida como un conjunto de componentes reutilizables y encapsulados. Esto se evidencia en la estructura del directorio src/components.',
    advantages:
      'Facilita el mantenimiento, la escalabilidad y la reutilización de código.',
  },
  {
    title: 'Patrón Proveedor (Provider Pattern)',
    description:
      'Se utiliza la API de Context de React para gestionar y proveer estados globales a través de la aplicación, como el estado de autenticación (src/context/AuthContext.tsx).',
    advantages:
      'Evita el "prop drilling" (pasar propiedades a través de múltiples niveles de componentes) y centraliza la lógica de estado.',
  },
  {
    title: 'Patrón de Hooks',
    description:
      'El proyecto utiliza hooks personalizados (ej. useAuth.ts, use-mobile.tsx) para encapsular y reutilizar lógica con estado entre componentes.',
    advantages:
      'Mejora la legibilidad y composición de la lógica de los componentes.',
  },
  {
    title: 'Enrutamiento Basado en Archivos (File-Based Routing)',
    description:
      'Next.js utiliza el sistema de archivos para definir las rutas de la aplicación. Las carpetas y archivos dentro de src/app determinan la estructura de las URLs.',
    advantages:
      'Simplifica la gestión de rutas y promueve una organización de proyecto intuitiva.',
  },
  {
    title: 'Server Actions',
    description:
      'La presencia de archivos como src/lib/actions.ts sugiere el uso de Server Actions de React, que permiten ejecutar código del lado del servidor directamente desde los componentes del cliente.',
    advantages:
      'Simplifica las mutaciones de datos, reduciendo la necesidad de crear endpoints de API explícitos.',
  },
];

const teamMembers = [
  'Daniel Meza',
  'Daniel Arzate',
  'Daniel Alejandro',
  'Kevin Sando',
  'Juan Pablo',
  'Said Diaz',
];

const frontendTasks = [
  {
    name: 'Daniel Meza',
    role: 'Diseño y Reactividad General',
    tasks:
      'Supervisar la consistencia del diseño general y la capacidad de respuesta (responsive design) de la aplicación. Definir y mantener la guía de estilos con Tailwind CSS, asegurar que la UI se adapte a diferentes tamaños de pantalla y colaborar en la implementación de componentes principales.',
  },
  {
    name: 'Daniel Arzate',
    role: 'Marcos y Modales - Frames & Modals',
    tasks:
      'Desarrollar componentes complejos de la interfaz de usuario, como ventanas modales, diálogos, y la estructura principal (frames) de las páginas. Implementar los componentes de UI de Shadcn/ui como Dialog, Card, etc., y asegurar su correcta funcionalidad y estado.',
  },
  {
    name: 'Daniel Alejandro',
    role: 'Animaciones',
    tasks:
      'Integrar animaciones y transiciones para mejorar la experiencia de usuario sin afectar el rendimiento. Extraer o crear animaciones, configurarlas en tailwind.config.ts y aplicarlas a los componentes para darles interactividad y fluidez.',
  },
  {
    name: 'Kevin Sando',
    role: 'Iconos y Activos Visuales',
    tasks:
      'Gestionar y optimizar todos los activos visuales, incluyendo iconos, imágenes y logos. Integrar una librería de iconos (como Lucide-React), optimizar imágenes para la web y asegurar que los recursos visuales se carguen de manera eficiente.',
  },
  {
    name: 'Juan Pablo',
    role: 'Reactivity y Lógica de Estado',
    tasks:
      'Manejar el estado del lado del cliente y la reactividad de los componentes. Crear y mantener los React Contexts, desarrollar hooks personalizados para la lógica de negocio y gestionar cómo los datos fluyen y se actualizan en la UI.',
  },
  {
    name: 'Said Diaz',
    role: 'TypeScript y Tipado',
    tasks:
      'Asegurar la calidad y mantenibilidad del código a través de un tipado estricto con TypeScript. Definir los tipos y interfaces para los datos de la aplicación, refactorizar el código para mejorar la seguridad de tipos y resolver errores de compilación de TypeScript.',
  },
];

const backendTasks = [
  {
    name: 'Daniel Meza',
    role: 'Gestión de Usuarios y Perfiles',
    nodes: 'alumno, users, administrador',
    tasks:
      'Implementar las funciones para crear, leer, actualizar y eliminar perfiles de usuarios y administradores. Gestionar la sincronización de datos de perfil entre el cliente y la base de datos.',
  },
  {
    name: 'Daniel Arzate',
    role: 'Gestión de Materiales y Préstamos',
    nodes: 'materiales, prestamos',
    tasks:
      'Desarrollar la lógica para registrar nuevos materiales, gestionar el inventario (cantidad), y crear y actualizar el estado de los préstamos (activo, devuelto, perdido).',
  },
  {
    name: 'Daniel Alejandro',
    role: 'Gestión de Adeudos y Pagos',
    nodes: 'adeudos, pago',
    tasks:
      'Crear la funcionalidad para generar adeudos cuando un material se pierde o daña. Implementar la lógica para registrar y verificar pagos, y actualizar el estado del adeudo.',
  },
  {
    name: 'Kevin Sando',
    role: 'Auditoría y Monitoreo de Administradores',
    nodes: 'admin_access, admin_activity',
    tasks:
      'Implementar el registro de eventos de acceso (login/logout) y las actividades importantes realizadas por los administradores en el sistema.',
  },
  {
    name: 'Juan Pablo',
    role: 'Sincronización en Tiempo Real',
    nodes: 'N/A',
    tasks:
      'Implementar los "listeners" de Firebase para nodos clave como prestamos y adeudos, para que la UI de los usuarios se actualice automáticamente.',
  },
  {
    name: 'Said Diaz',
    role: 'Lógica de Negocio y Notificaciones Backend',
    nodes: 'N/A',
    tasks:
      'Orquestar la interacción entre los diferentes nodos y gestionar la lógica de negocio. Por ejemplo, al marcar un prestamo como "perdido", debe disparar la creación de un nuevo registro en el nodo adeudos.',
  },
];

export function ProjectDocs() {
  const [selectedMember, setSelectedMember] = React.useState('all');

  const filteredFrontendTasks =
    selectedMember === 'all'
      ? frontendTasks
      : frontendTasks.filter((task) => task.name === selectedMember);

  const filteredBackendTasks =
    selectedMember === 'all'
      ? backendTasks
      : backendTasks.filter((task) => task.name === selectedMember);

  return (
    <Accordion
      type="single"
      collapsible
      className="w-full"
      defaultValue="item-2"
    >
      <AccordionItem value="item-1">
        <AccordionTrigger className="text-xl font-headline">
          1. Patrones de Diseño y Arquitectura del Proyecto
        </AccordionTrigger>
        <AccordionContent>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 pt-4">
            {designPatterns.map((pattern) => (
              <Card key={pattern.title}>
                <CardHeader>
                  <CardTitle>{pattern.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground font-semibold">
                    {pattern.description}
                  </p>
                  <p className="text-sm text-muted-foreground mt-2">
                    <span className="font-bold text-foreground">Ventajas:</span>{' '}
                    {pattern.advantages}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-2">
        <AccordionTrigger className="text-xl font-headline">
          2. Distribución de Tareas del Equipo
        </AccordionTrigger>
        <AccordionContent>
          <div className="flex justify-end my-4">
            <Select onValueChange={setSelectedMember} value={selectedMember}>
              <SelectTrigger className="w-[280px]">
                <SelectValue placeholder="Seleccionar un integrante" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos los integrantes</SelectItem>
                {teamMembers.map((member) => (
                  <SelectItem key={member} value={member}>
                    {member}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <Tabs defaultValue="frontend" className="w-full pt-4">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="frontend">A. Tareas de Frontend (Diseño y Reactividad)</TabsTrigger>
              <TabsTrigger value="backend">B. Tareas de Backend (Conexiones a Realtime Database)</TabsTrigger>
            </TabsList>
            <TabsContent value="frontend">
              <TaskTable tasks={filteredFrontendTasks} isBackend={false} />
            </TabsContent>
            <TabsContent value="backend">
              <TaskTable tasks={filteredBackendTasks} isBackend={true} />
            </TabsContent>
          </Tabs>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}

function TaskTable({
  tasks,
  isBackend,
}: {
  tasks: any[];
  isBackend: boolean;
}) {
  if (tasks.length === 0) {
    return <div className="text-center p-8 text-muted-foreground">No hay tareas para el integrante seleccionado.</div>
  }

  return (
    <Card className="mt-4">
      <CardContent className="p-0">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[150px]">Integrante</TableHead>
              <TableHead>Rol / Responsabilidad</TableHead>
              {isBackend && <TableHead>Nodos de Firebase</TableHead>}
              <TableHead>Tareas Principales</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {tasks.map((task) => (
              <TableRow key={task.name}>
                <TableCell className="font-medium">{task.name}</TableCell>
                <TableCell>{task.role}</TableCell>
                {isBackend && (
                  <TableCell>
                    <code className="font-code text-primary">{task.nodes}</code>
                  </TableCell>
                )}
                <TableCell className="text-muted-foreground">
                  {task.tasks}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
