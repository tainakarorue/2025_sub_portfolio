import { SidebarProvider, SidebarTrigger } from '@/components/ui/sidebar'

import { MainSidebar } from './main-sidebar'
import { MainBreadcrumbs } from './main-breadcrumbs'

interface Props {
  children: React.ReactNode
}

export const MainSidebarProvider = ({ children }: Props) => {
  return (
    <SidebarProvider>
      <MainSidebar />
      <div className="w-full flex flex-col">
        <div className="w-full flex items-center gap-x-2 p-4 border-b">
          <SidebarTrigger />
          <MainBreadcrumbs />
        </div>
        {children}
      </div>
    </SidebarProvider>
  )
}
