import {
  CLEAR_EXPORT_EMPLOYEE_DETAIL_STATE,
  CLEAR_EXPORT_EMPLOYEES_STATE,
  CLEAR_EXPORT_EMPLOYEES_PREVIEW_STATE,
  EXPORT_EMPLOYEE_DETAIL_REQUESTED,
  EXPORT_EMPLOYEES_REQUESTED,
  EXPORT_EMPLOYEES_PREVIEW_REQUESTED,
  GET_STUDY_PROGRAMS_REQUESTED
} from '../../constants'

/**
 * Export Employees
 *
 * @param {*} payload
 * @returns
 */
export const exportEmployees = (payload) => ({
  type: EXPORT_EMPLOYEES_REQUESTED,
  payload
})

/**
 * Export Employees Preview
 *
 * @param {*} payload
 * @returns
 */
export const exportEmployeesPreview = (payload) => ({
  type: EXPORT_EMPLOYEES_PREVIEW_REQUESTED,
  payload
})

/**
 * Get study-program options used by employee export filters.
 *
 * @returns
 */
export const getStudyPrograms = () => ({
  type: GET_STUDY_PROGRAMS_REQUESTED
})

/**
 * Export Employee Detail
 *
 * @param {*} payload
 * @returns
 */
export const exportEmployeeDetail = (payload) => ({
  type: EXPORT_EMPLOYEE_DETAIL_REQUESTED,
  payload
})

/**
 * Clear Export Employees State
 *
 * @returns
 */
export const clearExportEmployeesState = () => ({
  type: CLEAR_EXPORT_EMPLOYEES_STATE
})

/**
 * Clear Export Employees Preview State
 *
 * @returns
 */
export const clearExportEmployeesPreviewState = () => ({
  type: CLEAR_EXPORT_EMPLOYEES_PREVIEW_STATE
})

/**
 * Clear Export Employee Detail State
 *
 * @returns
 */
export const clearExportEmployeeDetailState = () => ({
  type: CLEAR_EXPORT_EMPLOYEE_DETAIL_STATE
})
