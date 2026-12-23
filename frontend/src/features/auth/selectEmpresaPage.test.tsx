import type { ReactNode } from 'react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { cleanup, render, screen } from '@testing-library/react'
import { I18nextProvider } from 'react-i18next'
import { MemoryRouter } from 'react-router-dom'
import i18n from '../../i18n/i18n'
import { SelectEmpresaPage } from './ShellPage'
import type { EmpresaSelectorPageProps } from '@paqsuite/react-core'

const empresaSelectorMock = vi.fn((_props: EmpresaSelectorPageProps) => (
  <div data-testid="empresa-selector-mock" />
))

vi.mock('@paqsuite/react-core', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@paqsuite/react-core')>()
  return {
    ...actual,
    EmpresaSelectorPage: (props: EmpresaSelectorPageProps) => empresaSelectorMock(props),
    changeActiveEmpresa: vi.fn(),
    syncPsShellBridgeTokens: vi.fn(),
  }
})

vi.mock('./authSessionStore', () => ({
  getAuthSession: vi.fn(() => ({
    user: { id: 1, usuario: 'demo', locale: 'pt' },
    empresas: [{ id: 10, nombreEmpresa: 'Empresa A', theme: 'paqsuite.violet.generic' }],
  })),
  patchAuthSession: vi.fn(),
}))

vi.mock('../../theme/applyPartesAppearance', () => ({
  applyPartesAppearance: vi.fn(() => Promise.resolve()),
}))

vi.mock('../../theme/devExtremeThemeSwitcher', () => ({
  getActiveEmpresaThemeFromSession: vi.fn(() => 'paqsuite.violet.generic'),
}))

afterEach(() => {
  cleanup()
  empresaSelectorMock.mockClear()
})

function renderSelector() {
  return render(
    <I18nextProvider i18n={i18n}>
      <MemoryRouter>
        <SelectEmpresaPage />
      </MemoryRouter>
    </I18nextProvider>,
  )
}

describe('SelectEmpresaPage', () => {
  it('expone shellSelectorPage sin wrapper authPage', () => {
    renderSelector()
    const shell = screen.getByTestId('shellSelectorPage')
    expect(shell.tagName).toBe('DIV')
    expect(shell.classList.contains('authPage')).toBe(false)
  })

  it('pasa locale y título i18n al SDK', () => {
    renderSelector()
    expect(empresaSelectorMock).toHaveBeenCalled()
    const props = empresaSelectorMock.mock.calls[0][0]
    expect(props.locale).toBe('pt')
    expect(typeof props.title).toBe('string')
    expect(props.title).toBeTruthy()
    expect(props.blockedMessage).toBeTruthy()
  })
})