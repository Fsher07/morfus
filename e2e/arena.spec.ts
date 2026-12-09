import { expect, test } from '@playwright/test'

test('draws the arena and applies the selected render quality', async ({ page }) => {
  // Observe a triangle draw to the visible canvas, after the shadow pass.
  await page.addInitScript(() => {
    const gl = WebGL2RenderingContext.prototype
    function markFrame(context: WebGL2RenderingContext, mode: number, count: number) {
      if (
        mode === context.TRIANGLES &&
        count >= 3 &&
        !context.getParameter(context.DRAW_FRAMEBUFFER_BINDING) &&
        context.canvas instanceof HTMLCanvasElement
      ) {
        context.canvas.dataset.frameDrawn = 'true'
      }
    }
    const drawArrays = gl.drawArrays
    gl.drawArrays = function (mode, first, count) {
      drawArrays.call(this, mode, first, count)
      markFrame(this, mode, count)
    }
    const drawElements = gl.drawElements
    gl.drawElements = function (mode, count, type, offset) {
      drawElements.call(this, mode, count, type, offset)
      markFrame(this, mode, count)
    }
  })
  await page.goto('/')
  await expect(page.getByRole('heading', { name: 'Combat Lab' })).toBeVisible()
  const canvas = page.getByRole('img', { name: /gladiator and a training guard/ }).locator('canvas')
  await expect(canvas).toHaveAttribute('data-frame-drawn', 'true')
  const pixelRatio = () =>
    canvas.evaluate((element: HTMLCanvasElement) => Number((element.width / element.clientWidth).toFixed(1)))
  await expect.poll(pixelRatio).toBe(await page.evaluate(() => Math.min(devicePixelRatio, 1.5)))
  await page.getByLabel('Render quality').selectOption('low')
  await expect.poll(pixelRatio).toBe(1)
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
  expect(await page.pageErrors()).toHaveLength(0)
})

test('shows a readable fallback when WebGL2 is unavailable', async ({ page }) => {
  await page.addInitScript(() => {
    const prototype = HTMLCanvasElement.prototype
    prototype.getContext = new Proxy(prototype.getContext, {
      apply(target, canvas, args) {
        return args[0] === 'webgl2' ? null : Reflect.apply(target, canvas, args)
      },
    })
  })
  await page.goto('/')
  await expect(page.getByRole('status')).toContainText('WebGL2')
  await expect(page.getByRole('heading', { name: 'Combat Lab' })).toBeVisible()
  expect(await page.pageErrors()).toHaveLength(0)
})
