"use client"

import * as React from "react"

import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar"
import { BuildingPage } from "./building-page"
import { firstBuildings, firstRepairs, unitsOf, type Unit } from "./data"
import { LettingsSidebar } from "./lettings-sidebar"
import { ListPage } from "./list-page"

export function SidebarFloating() {
  const [page, setPage] = React.useState("linden")
  const [buildings, setBuildings] = React.useState(firstBuildings)
  const [repairs, setRepairs] = React.useState(firstRepairs)

  const building = buildings.find((item) => item.id === page)
  const units = buildings.flatMap(unitsOf)

  const updateUnit = (id: string, change: Partial<Unit>) =>
    setBuildings((all) =>
      all.map((item) => ({
        ...item,
        floors: item.floors.map((floor) => ({
          ...floor,
          units: floor.units.map((unit) =>
            unit.id === id ? { ...unit, ...change } : unit
          ),
        })),
      }))
    )

  return (
    <SidebarProvider className="bg-muted dark:bg-background">
      <LettingsSidebar
        page={page}
        onNavigate={setPage}
        counts={{
          leaving: units.filter((unit) => unit.state === "notice").length,
          "repairs-open": repairs.filter((repair) => !repair.done).length,
          "rent-late": units.filter((unit) => unit.state === "late").length,
        }}
        due={units.reduce((sum, unit) => sum + (unit.tenant ? unit.rent : 0), 0)}
        late={units.reduce(
          (sum, unit) => sum + (unit.state === "late" ? unit.rent : 0),
          0
        )}
      />
      <SidebarInset className="@container min-w-0 gap-2 bg-transparent p-2 md:peer-data-[state=expanded]:pl-0">
        {building ? (
          <BuildingPage
            key={building.id}
            building={building}
            repairs={repairs.filter((repair) => repair.building === building.id)}
            onUpdate={updateUnit}
            onAddRepair={(unit, title) =>
              setRepairs((all) => [
                { id: Date.now(), building: building.id, unit, title, done: false },
                ...all,
              ])
            }
          />
        ) : (
          <ListPage
            key={page}
            page={page}
            buildings={buildings}
            repairs={repairs}
            onOpen={setPage}
            onToggleRepair={(id) =>
              setRepairs((all) =>
                all.map((repair) =>
                  repair.id === id ? { ...repair, done: !repair.done } : repair
                )
              )
            }
          />
        )}
      </SidebarInset>
    </SidebarProvider>
  )
}
