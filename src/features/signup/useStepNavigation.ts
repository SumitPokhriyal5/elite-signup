import { useCallback } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

import { FLOW_ORDER, ROUTES, TOTAL_STEPS, WIZARD_STEPS, stepIndexFor } from '@/lib/routes'
import { useWizard } from './WizardContext'

/**
 * Single place that knows how to move through the flow.
 * Steps call patch() for their own data, then goNext() — they never name a route.
 */
export function useStepNavigation() {
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const { reachIndex } = useWizard()

  const flowIndex = FLOW_ORDER.indexOf(pathname)
  const stepIndex = stepIndexFor(pathname)
  const isWizardStep = stepIndex !== -1
  const isLastFlowStep = flowIndex === FLOW_ORDER.length - 1

  const goNext = useCallback(() => {
    if (flowIndex === -1) return
    if (isLastFlowStep) {
      navigate(ROUTES.welcome)
      return
    }
    const next = flowIndex + 1
    reachIndex(next)
    navigate(FLOW_ORDER[next])
  }, [flowIndex, isLastFlowStep, navigate, reachIndex])

  const goBack = useCallback(() => {
    if (flowIndex <= 0) {
      navigate(ROUTES.splash)
      return
    }
    navigate(FLOW_ORDER[flowIndex - 1])
  }, [flowIndex, navigate])

  return {
    goNext,
    goBack,
    flowIndex,
    /** 1-based position among the four GETTING READY steps, or null. */
    stepNumber: isWizardStep ? stepIndex + 1 : null,
    stepLabel: isWizardStep ? WIZARD_STEPS[stepIndex].label : null,
    totalSteps: TOTAL_STEPS,
    isWizardStep,
    isLastFlowStep,
  }
}