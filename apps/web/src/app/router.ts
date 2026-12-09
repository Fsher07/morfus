import { createRootRoute, createRoute, createRouter } from '@tanstack/react-router'
import { CombatLab } from '../features/combat-lab/CombatLab'

const rootRoute = createRootRoute()
const combatLabRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: CombatLab,
})

export const router = createRouter({
  routeTree: rootRoute.addChildren([combatLabRoute]),
})

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}
