import { beforeEach, describe, expect, it, vi } from 'vitest'

const { applyPsAppearanceMock } = vi.hoisted(() => ({
  applyPsAppearanceMock: vi.fn(async () => undefined),
}))

vi.mock('@paqsuite/react-core', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@paqsuite/react-core')>()
  return {
    ...actual,
    applyPsAppearance: applyPsAppearanceMock,
  }
})

import { applyPartesAppearance, resolvePaqsuiteThemeKey } from './applyPartesAppearance'

describe('applyPartesAppearance', () => {
  beforeEach(() => {
    applyPsAppearanceMock.mockClear()
  })

  it('delega en applyPsAppearance con clave paqsuite', async () => {
    await applyPartesAppearance('paqsuite.burgundy.generic')
    expect(applyPsAppearanceMock).toHaveBeenCalledWith('paqsuite.burgundy.generic')
  })

  it('resolvePaqsuiteThemeKey normaliza stock a paqsuite', () => {
    expect(resolvePaqsuiteThemeKey('generic.darkviolet')).toBe('paqsuite.violet.generic')
  })
})